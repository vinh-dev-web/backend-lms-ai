const schoolService = require("../services/schoolService");

const getAllSchools = async (req, res) => {
  try {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      type: req.query.type,
      search: req.query.search,
      isActive: req.query.isActive,
    };

    const data = await schoolService.getAllSchoolsService(filters);
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error get all schools controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const getSchoolById = async (req, res) => {
  try {
    const data = await schoolService.getSchoolByIdService(req.params.id);
    return res.status(data.code === 0 ? 200 : 404).json(data);
  } catch (error) {
    console.log("Error get school by id controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const createSchool = async (req, res) => {
  try {
    if (!req.body.name || !req.body.code || !req.body.type) {
      return res.status(400).json({
        code: -1,
        message: "Tên, mã và loại trường không được để trống",
      });
    }

    const data = await schoolService.createSchoolService(req.body);
    return res.status(data.code === 0 ? 201 : 400).json(data);
  } catch (error) {
    console.log("Error create school controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const updateSchool = async (req, res) => {
  try {
    const data = await schoolService.updateSchoolService(
      req.params.id,
      req.body
    );
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error update school controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

const deleteSchool = async (req, res) => {
  try {
    const data = await schoolService.deleteSchoolService(req.params.id);
    return res.status(data.code === 0 ? 200 : 400).json(data);
  } catch (error) {
    console.log("Error delete school controller:", error);
    return res.status(500).json({
      code: -1,
      message: "Lỗi server",
    });
  }
};

module.exports = {
  getAllSchools,
  getSchoolById,
  createSchool,
  updateSchool,
  deleteSchool,
};
