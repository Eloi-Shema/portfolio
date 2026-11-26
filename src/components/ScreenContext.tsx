"use client";

import { createContext, useContext } from "react";

/** True once the CRT screen has powered on. */
export const ScreenOnContext = createContext(false);
export const useScreenOn = () => useContext(ScreenOnContext);
