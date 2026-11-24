import api from "./api";

const validate = async (word) => {
    const response = await api.get("/api/validate", { params: { word } });
    return response.data.exists;
};

export default {
    validate,
};
