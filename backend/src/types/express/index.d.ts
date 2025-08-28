import "express";

declare module "express-serve-static-core" {
  interface Request {
    user?: any; // Or define a specific interface for your JWT payload
  }
}
