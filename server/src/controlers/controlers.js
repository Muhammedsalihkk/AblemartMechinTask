import { urlgetService, urlregiterService } from "../services/service.js";

export const urlRegister = async (req, res) => {
  try {
    const { url } = req.body;    
    const response = await urlregiterService(url)
  
    
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json(error.message);
  }
};
export const urlget = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await urlgetService(id);
    console.log("link",response);
    
    res.redirect(response);
  } catch (error) {
    res.status(500).json(error.message);
  }
};
