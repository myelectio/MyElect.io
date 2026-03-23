import { Button } from "@/components/ui/button";

export function StandardButton({
  label = "Continue",
  link,
  onClick,
}: {
  label?: string;
  link: string;
  onClick?: () => void;
}) {
  return (
    <div className="text-center">
      <a href={link}>
        <Button variant="outline" type="button" onClick={onClick}>
          {label}
        </Button>
      </a>
    </div>
  );
}
