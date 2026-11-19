const steps = [
  "Разобраться в задаче",
  "Показать рабочий пример",
  "Дать попробовать",
  "Объяснить, как проверить",
] as const;

/** Labels a homepage block with the step of the method it demonstrates. */
export default function MethodTag({ step }: { step: 1 | 2 | 3 | 4 }) {
  return (
    <p className="method-tag">
      <b aria-hidden="true">{step}</b>
      <span>
        <span className="visually-hidden">Шаг {step} из 4: </span>
        {steps[step - 1]}
      </span>
    </p>
  );
}
