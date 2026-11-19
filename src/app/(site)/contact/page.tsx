import { Intro } from "@/components/site/Content";
import Contact from "@/components/Contact";
export const metadata = {
  title: "Контакт",
  alternates: { canonical: "/contact" },
};
const first = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : v) ?? null;
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const q = await searchParams;
  return (
    <>
      <Intro label="Личная связь" title="С какой задачей вы пришли?">
        <p>
          Выберите тему и напишите напрямую. Начнём с процесса, аудитории и
          желаемого результата.
        </p>
      </Intro>
      <Contact type={first(q.type)} project={first(q.project)} />
    </>
  );
}
