interface ProgramCardProps {
  number: string;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

export default function ProgramCard({
  number,
  title,
  description,
  bgColor,
  textColor,
}: ProgramCardProps) {
  return (
    <div className={`${bgColor} ${textColor} rounded-lg p-8 md:p-12`}>
      <p className="text-xs tracking-widest font-bold opacity-70 mb-6">
        PROGRAM {number}
      </p>
      <h3 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
        {title}
      </h3>
      <p className={`text-sm md:text-base leading-relaxed ${textColor} opacity-85`}>
        {description}
      </p>
    </div>
  );
}
