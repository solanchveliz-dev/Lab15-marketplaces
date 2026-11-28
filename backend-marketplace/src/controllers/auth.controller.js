const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

const buildAuthPayload = (user) => {
  const role = user.role ? user.role.nombre : null;
  const token = jwt.sign(
    { id: user.id, email: user.email, nombre: user.nombre, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
  return {
    token,
    user: { id: user.id, nombre: user.nombre, email: user.email, role }
  };
};

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body || {};

    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, email y contraseña son requeridos',
        data: null
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La contraseña debe tener al menos 6 caracteres',
        data: null
      });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'El email ya está registrado',
        data: null
      });
    }

    // Todo usuario registrado desde la web es CUSTOMER
    const customerRole = await Role.findOne({ where: { nombre: 'CUSTOMER' } });
    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      nombre,
      email,
      password: hash,
      roleId: customerRole.id
    });
    user.role = customerRole;

    res.status(201).json({
      success: true,
      message: 'Usuario registrado correctamente',
      data: buildAuthPayload(user)
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar usuario',
      data: null
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y contraseña son requeridos',
        data: null
      });
    }

    const user = await User.findOne({
      where: { email },
      include: [{ model: Role, as: 'role' }]
    });

    const valid = user && (await bcrypt.compare(password, user.password));
    if (!valid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Inicio de sesión exitoso',
      data: buildAuthPayload(user)
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión',
      data: null
    });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{ model: Role, as: 'role' }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Usuario obtenido correctamente',
      data: { id: user.id, nombre: user.nombre, email: user.email, role: user.role.nombre }
    });
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener usuario',
      data: null
    });
  }
};
