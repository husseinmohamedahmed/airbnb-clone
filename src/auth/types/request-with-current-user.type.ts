import type { Request } from 'express';
import { IPrincipal } from '../interfaces/principal.interface';
export type RequestWithCurrentUser = Request & {
  currentUser?: IPrincipal;
};