

import { supabase } from "./supabase.js";

async function protectDashboard() {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
        window.location.replace("login.html");
        return;
    }

    document.body.style.visibility = "visible";
}

protectDashboard();