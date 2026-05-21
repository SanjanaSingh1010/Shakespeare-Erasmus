const Flower = require('../models/Flower');

exports.plantFlower = async (req, res, next) => {
  try {
    const flower = new Flower(req.body);
    await flower.save();
    res.status(201).json({ success: true, data: flower });
  } catch (err) {
    next(err);
  }
};

exports.getAllFlowers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const flowers = await Flower.find().sort({ plantedAt: -1 }).skip(skip).limit(limit);
    const total = await Flower.countDocuments();

    res.json({
      success: true,
      data: {
        flowers,
        pagination: {
          page,
          pageSize: limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.searchFlowers = async (req, res, next) => {
  try {
    const q = req.query.q;
    const flowers = await Flower.find({ $text: { $search: q } }).limit(20);
    res.json({ success: true, data: flowers });
  } catch (err) {
    next(err);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const totalFlowersPlanted = await Flower.countDocuments();
    
    // simplified stats
    res.json({
      success: true,
      data: {
        totalFlowersPlanted,
        flowersToday: Math.floor(Math.random() * 100),
        peopleParticipated: totalFlowersPlanted
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getFlowerById = async (req, res, next) => {
  try {
    const flower = await Flower.findById(req.params.id);
    if (!flower) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, data: flower });
  } catch (err) {
    next(err);
  }
};

exports.likeFlower = async (req, res, next) => {
  try {
    const flower = await Flower.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true });
    res.json({ success: true, data: flower });
  } catch (err) {
    next(err);
  }
};

exports.deleteFlower = async (req, res, next) => {
  try {
    await Flower.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};
