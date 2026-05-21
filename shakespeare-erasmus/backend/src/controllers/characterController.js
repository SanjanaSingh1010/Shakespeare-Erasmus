const Character = require('../models/Character');

exports.getAllCharacters = async (req, res, next) => {
  try {
    const characters = await Character.find();
    res.json({ success: true, data: characters });
  } catch (err) {
    next(err);
  }
};

exports.getCharacterById = async (req, res, next) => {
  try {
    const character = await Character.findById(req.params.id);
    if (!character) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, data: character });
  } catch (err) {
    next(err);
  }
};

exports.matchCharacter = async (req, res, next) => {
  try {
    // Stub for matching logic
    // AI Team should replace this
    const characters = await Character.find();
    const match = characters.length > 0 ? characters[0] : null;
    res.json({ success: true, data: { character: match } });
  } catch (err) {
    next(err);
  }
};

exports.getCharacterResponse = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: {
        response: `Placeholder response for emotion: ${req.params.emotion}`
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.createCharacter = async (req, res, next) => {
  try {
    const char = new Character(req.body);
    await char.save();
    res.status(201).json({ success: true, data: char });
  } catch (err) {
    next(err);
  }
};
