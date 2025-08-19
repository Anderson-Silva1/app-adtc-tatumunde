type CredoProps = {
  title: string;
  description: string;
  color: string;
  colorText: string;
};

export const Credo = ({ description, title, color, colorText }: CredoProps) => {
  return (
    <div
      className={`flex h-80 w-110 flex-col items-start justify-start gap-4 rounded-2xl p-8 ${color} ${colorText}`}
    >
      <h2 className="text-2xl font-bold lg:text-4xl">{title}</h2>
      <p>{description}</p>
    </div>
  );
};
