
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

export const supabaseUrl =
    "https://uvaxltpelvevxpkkhxpp.supabase.co";

export const supabasePublishableKey =
    "sb_publishable_nr4mqk_E4tUfoE5bTHM4Aw_biHedP_r";

export const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey
);