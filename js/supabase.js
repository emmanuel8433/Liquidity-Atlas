

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Your Supabase project URL
const supabaseUrl = "https://uvaxltpelvevxpkkhxpp.supabase.co";

// Your Supabase publishable key
const supabasePublishableKey = "sb_publishable_nr4mqk_E4tUfoE5bTHM4Aw_biHedP_r";

// Create the connection
export const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey
);
