import { usePDF } from "react-to-pdf";

export const useExport = (filename: string = "fattura.pdf") => {
  const { toPDF, targetRef } = usePDF({ filename });

  return {
    toPDF,
    targetRef,
  };
};
