"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

// Login Function
export async function login(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  console.log("User trying to login:", email);
  
  // මෙතැනට පසුව නියම Login Logic එක දාන්න පුළුවන්
  
  redirect("/"); // සාර්ථක නම් Dashboard එකට යවන්න
}

// Logout Function (මෙය තමයි අලුතින් එකතු කළේ)
export async function logout() {
  // Session clear කරන logic එක මෙතනට එන්න ඕනේ
  console.log("Logging out...");
  
  // Login පිටුවට යවන්න
  redirect("/login");
}