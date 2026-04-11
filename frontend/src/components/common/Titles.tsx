function TitleOne({ title }: { title: string }) {
  return <h1 className="text-4xl font-bold text-center text-text-base mb-3">{title}</h1>
}



function TitleTwo({ title }: { title: string }) {
  return <h2 className="text-3xl font-semibold text-center text-text-base mb-3">{title}</h2>
}

function TitleThree({ title }: { title: string }) {
  return <h3 className="text-xl font-bold text-center text-text-base mb-3">{title}</h3>
}

export const Titles = {
  One: TitleOne,
  Two: TitleTwo,
  Three: TitleThree
}