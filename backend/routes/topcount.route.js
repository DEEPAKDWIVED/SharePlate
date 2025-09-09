const { getTop5Restaurants, getTop5Volunteers } = require("../controllers/Topcount.controller");



module.exports=(app)=>{
    app.get("/rescuefood/api/v1/top-restaurants", getTop5Restaurants);
    app.get("/rescuefood/api/v1/top-volunteers", getTop5Volunteers);
}