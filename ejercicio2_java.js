const crearYAnadir = (tagName, parent = document.body) => {
    const element = document.createElement(tagName);
    parent.appendChild(element);
    return element;
  };
  
  crearYAnadir('div');
  
  const divConP = crearYAnadir('div');
  crearYAnadir('p', divConP);
  
  const divLoop = crearYAnadir('div');
  for (let i = 0; i < 6; i++) {
    crearYAnadir('p', divLoop);
  }
  
  const pDinamico = crearYAnadir('p');
  pDinamico.textContent = 'Soy dinámico!';
  
  const h2Target = document.querySelector('.fn-insert-here');
  if (h2Target) {
    h2Target.textContent = 'Wubba Lubba dub dub';
  }
  
  const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
  const ulApps = crearYAnadir('ul');
  apps.map(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ulApps.appendChild(li);
  });
  
  document.querySelectorAll('.fn-remove-me').forEach(el => el.remove());
  
  const pEntreDivs = document.createElement('p');
  pEntreDivs.textContent = 'Voy en medio!';
  const todosLosDivs = document.querySelectorAll('div');
  if (todosLosDivs.length > 1) {
    document.body.insertBefore(pEntreDivs, todosLosDivs[1]);
  }
  
  document.querySelectorAll('.fn-insert-here').forEach(div => {
    const pDentro = document.createElement('p');
    pDentro.textContent = 'Voy dentro!';
    div.appendChild(pDentro);
  });