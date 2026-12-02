import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user-model.js";

// KAYIT (REGISTER)
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Eksik alan kontrolü -> 400
    if (!name || !email || !password) {
      return res.status(400).json({
        error: { message: "Tüm alanlar (name, email, password) zorunludur." },
      });
    }

    // 2. Parola uzunluk kontrolü -> 400
    if (password.length < 6) {
      return res.status(400).json({
        error: { message: "Parola en az 6 karakter olmalıdır." },
      });
    }

    // 3. Mevcut e-posta kontrolü -> 409 Conflict
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        error: { message: "Bu e-posta adresi zaten kayıtlı." },
      });
    }

    // 4. Parolayı hash'leme (maliyet = 10)
    const passwordHash = await bcrypt.hash(password, 10);

    // 5. Kullanıcıyı veritabanında oluşturma
    const user = await User.create({
      name,
      email,
      passwordHash,
    });

    // 6. 201 Created yanıtı
    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({
      error: { message: "Sunucu hatası: " + error.message },
    });
  }
};

// GİRİŞ (LOGIN)
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Body kontrolü -> 400
    if (!email || !password) {
      return res.status(400).json({
        error: { message: "E-posta ve parola zorunludur." },
      });
    }

    // 2. E-postayla kullanıcıyı bul
    const user = await User.findOne({ email });
    if (!user) {
      // Saldırgan tespitini engellemek için aynı mesaj ve 401
      return res.status(401).json({
        error: { message: "Invalid email or password" },
      });
    }

    // 3. Parolayı hash ile karşılaştır
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      // Aynı mesaj ve 401
      return res.status(401).json({
        error: { message: "Invalid email or password" },
      });
    }

    // 4. JWT Token imzalama (payload'a sub: user._id verilir)
    const token = jwt.sign(
      { sub: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    // 5. 200 ile { token, user } döndür
    return res.status(200).json({
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      error: { message: "Sunucu hatası: " + error.message },
    });
  }
};
// BEN KİMİM? (/auth/me)
export const me = async (req, res) => {
  try {
    // Auth middleware'inden gelen req.user.id ile kullanıcıyı veritabanında bul
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({
        error: { message: "Kullanıcı bulunamadı." },
      });
    }

    // toJSON sayesinde passwordHash sızmadan 200 dönülür
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      error: { message: "Sunucu hatası: " + error.message },
    });
  }
};