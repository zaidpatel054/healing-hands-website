import {
  Activity,
  Baby,
  Bone,
  FileText,
  Heart,
  Stethoscope,
  type LucideProps,
} from "lucide-react";
import type { SpecialityIconName } from "../../data/specialities";

interface SpecialityIconProps extends LucideProps {
  name: SpecialityIconName;
}

export function SpecialityIcon({ name, ...props }: SpecialityIconProps) {
  switch (name) {
    case "surgical":
      return <Activity aria-hidden="true" {...props} />;
    case "gynaecology":
      return <Heart aria-hidden="true" {...props} />;
    case "orthopaedics":
      return <Bone aria-hidden="true" {...props} />;
    case "medicine":
      return <Stethoscope aria-hidden="true" {...props} />;
    case "paediatrics":
      return <Baby aria-hidden="true" {...props} />;
    case "oncosurgery":
      return <FileText aria-hidden="true" {...props} />;
  }
}
