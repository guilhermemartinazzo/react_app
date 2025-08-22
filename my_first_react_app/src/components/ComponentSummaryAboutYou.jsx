const ComponentSummaryAboutYou = (props) => {
  return (
    <>
      <h1>Nome: {props.name}</h1>
      <h1>Idade: {props.age}</h1>
      <h1>Profissão: {props.profession}</h1>
      <h1>{props.teste}</h1>
      <div>{props.children}</div>
    </>
  );
};
export default ComponentSummaryAboutYou;
