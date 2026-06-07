import jwt from 'jsonwebtoken';

// Clave secreta (en producción usar process.env.JWT_SECRET)
const SECRET = 'mi_clave_secreta_123';

export const login = async (req, res) => {
  try {
    const { usuario, password } = req.body;
    
    // Validación de credenciales (ejemplo con valores fijos)
    if (usuario !== 'admin' || password !== '1234') {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }
    
    // Generar token (el payload no debe contener contraseñas)
    const token = jwt.sign(
      { usuario }, 
      SECRET, 
      { expiresIn: '2h' }
    );
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
