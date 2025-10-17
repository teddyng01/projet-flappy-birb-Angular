import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // Récupérer le token du sessionStorage
  const token = sessionStorage.getItem('token');

  // Si un token existe, l'ajouter au header Authorization
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Continuer avec la requête (modifiée ou non)
  return next(req);
};