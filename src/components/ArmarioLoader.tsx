"use client";
import { useEffect } from "react";
import { useArmario } from "@/store/armario";
import { useComparador } from "@/store/comparator";

/** Carga tu armario y tu foto del dispositivo y mantiene los looks coherentes. */
export function ArmarioLoader() {
  const cargar = useArmario((s) => s.cargar);
  const cargado = useArmario((s) => s.cargado);
  const propias = useArmario((s) => s.propias);
  const ejemplos = useArmario((s) => s.mostrarEjemplos);
  useEffect(() => {
    void useComparador.persist.rehydrate();
    void cargar();
  }, [cargar]);
  useEffect(() => {
    if (cargado) useComparador.getState().limpiarHuerfanas();
  }, [cargado, propias, ejemplos]);
  return null;
}
