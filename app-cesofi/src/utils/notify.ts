import { Alert as RNAlert, Platform } from 'react-native';

// react-native-web NO implementa Alert.alert — su versión es un no-op literal
// (`static alert() {}`), así que en la web (hoy el único build que existe de esta app)
// cualquier Alert.alert(...) quedaba en silencio total: el código corría, pero el usuario
// nunca se enteraba de un error, de una validación fallida, ni de una confirmación de éxito.
//
// Este wrapper usa el Alert nativo de verdad en iOS/Android, y en web cae a window.alert
// (bloqueante pero 100% visible) para que el mensaje sí le llegue a quien esté usando la app.
function alert(title: string, message?: string): void {
  if (Platform.OS !== 'web') {
    RNAlert.alert(title, message);
    return;
  }

  // eslint-disable-next-line no-alert
  window.alert(message ? `${title}\n\n${message}` : title);
}

export const Alert = { alert };
