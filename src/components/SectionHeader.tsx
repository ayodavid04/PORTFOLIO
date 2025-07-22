export default function SectionHeader({ title }: { title: string }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold inline-block text-black dark:text-white">
        {title}
        <span className="block h-1 w-16 mx-auto mt-2 bg-gradient-to-r from-indigo-400 to-purple-500 rounded" />
      </h2>
    </div>
  );
}
