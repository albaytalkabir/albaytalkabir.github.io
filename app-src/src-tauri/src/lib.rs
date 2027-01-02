use std::net::UdpSocket;
use std::sync::{Arc, Mutex};
use tauri::{AppHandle, Emitter, State};

const LAN_PORT: u16 = 47831;

#[derive(Default)]
struct LanState {
    socket: Mutex<Option<Arc<UdpSocket>>>,
}

#[tauri::command]
fn lan_start(app: AppHandle, state: State<'_, LanState>) -> Result<(), String> {
    let mut guard = state.socket.lock().map_err(|e| e.to_string())?;
    if guard.is_some() {
        return Ok(());
    }
    let socket = UdpSocket::bind(("0.0.0.0", LAN_PORT)).map_err(|e| e.to_string())?;
    socket.set_broadcast(true).map_err(|e| e.to_string())?;
    let socket = Arc::new(socket);
    let recv = socket.clone();
    std::thread::spawn(move || {
        let mut buf = vec![0u8; 65536];
        loop {
            match recv.recv_from(&mut buf) {
                Ok((n, _addr)) => {
                    if n == 0 || n > 60000 {
                        continue;
                    }
                    if let Ok(text) = std::str::from_utf8(&buf[..n]) {
                        let _ = app.emit("lan-message", text.to_string());
                    }
                }
                Err(_) => break,
            }
        }
    });
    *guard = Some(socket);
    Ok(())
}

#[tauri::command]
fn lan_send(state: State<'_, LanState>, payload: String) -> Result<(), String> {
    if payload.len() > 60000 {
        return Err("payload too large".into());
    }
    let guard = state.socket.lock().map_err(|e| e.to_string())?;
    if let Some(socket) = guard.as_ref() {
        // بث على الشبكة المحلية: حضور/عرض/رد موقّع، التحقق في الواجهة
        let _ = socket.send_to(payload.as_bytes(), ("255.255.255.255", LAN_PORT));
    }
    Ok(())
}

#[tauri::command]
fn lan_stop(state: State<'_, LanState>) -> Result<(), String> {
    let mut guard = state.socket.lock().map_err(|e| e.to_string())?;
    *guard = None;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(LanState::default())
        .invoke_handler(tauri::generate_handler![lan_start, lan_send, lan_stop])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
