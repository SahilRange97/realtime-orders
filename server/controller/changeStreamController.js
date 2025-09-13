const Order = require("../models/order");
const { getIO } = require("../config/socket");

function watchOrders() {
    const changeStream = Order.watch();

    changeStream.on("change", (change) => {
        console.log("DB Change detected:", change);

        const io = getIO();
        io.emit("orders:change", change);
    });
}

module.exports = { watchOrders };
