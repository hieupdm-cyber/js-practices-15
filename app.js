function showWelcome(user) {
    let name;
    if (user.name) {
        name = user.name;
    } else {
        name = "Khách";
    }
    
    let badge;
    if (user.isVip) {
        badge = "*";
    } else {
        badge = "";
    }
    
    console.log("Chào mừng " + name + " " + badge);
}

