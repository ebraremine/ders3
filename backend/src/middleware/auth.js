import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 1. Authorization başlığı kontrolü ("Bearer " ile başlamalı) -> 401
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: { message: "Unauthorized. Missing or invalid Authorization header." },
      });
    }

    // 2. "Bearer " kelimesini kesip token'ı alma
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        error: { message: "Unauthorized. Token is missing." },
      });
    }

    // 3. Token'ı doğrula (verify)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Payload içindeki sub alanını req.user.id nesnesine atama
    req.user = { id: decoded.sub };

    // 5. Controller'a devret
    next();
  } catch (error) {
    // Token bozuk, süresi dolmuş veya başka bir secret ile imzalanmışsa -> 401
    return res.status(401).json({
      error: { message: "Unauthorized. Invalid or expired token." },
    });
  }
};