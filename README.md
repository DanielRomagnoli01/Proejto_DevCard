#  README DO PROJETO GERADO POR IA!


# DevCard 💳

Atividade Prática IA2.1 — Aplicações Móveis  
Prof. Brendo Vale

---

## O que é esse projeto?

O DevCard é um aplicativo de cartão de visita digital para devs. O usuário preenche seus dados (nome, cargo, tecnologia favorita etc.) e gera um cartão estilizado com seu perfil de desenvolvedor.

Esse app foi feito usando **React Native com Expo Router** como atividade prática da disciplina.

---

## Como rodar o projeto

**Pré-requisitos:** Node.js instalado, Expo Go no celular ou emulador configurado.

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/projeto-devcard.git
cd projeto-devcard

# 2. Instale as dependências
npm install

# 3. Inicie o projeto
npx expo start

# Se algo estiver estranho, use:
npx expo start -c
```

Depois é só escanear o QR code com o Expo Go ou pressionar `a` para abrir no emulador Android.

---

## Estrutura de pastas

```
projeto-devcard/
├── app.json
├── package.json
├── tsconfig.json
└── src/
    └── app/
        ├── _layout.tsx   → configuração da navegação (Stack)
        ├── index.tsx     → tela de boas-vindas
        ├── cadastro.tsx  → formulário de dados do dev
        ├── preview.tsx   → visualização do cartão gerado
        └── sucesso.tsx   → tela de confirmação final
```

---

## Telas do aplicativo

### Tela 1 — Boas-vindas (`index.tsx`)

Tela inicial do app. Mostra o nome "DevCard", um emoji de cartão, o subtítulo e um botão "Criar meu cartão" que leva para o formulário.

![Tela de boas-vindas](./screenshots/tela1-boasvindas.png)

---

### Tela 2 — Cadastro (`cadastro.tsx`)

Formulário com 5 campos para o dev preencher:

- **Nome completo** — obrigatório, mínimo 3 caracteres
- **Cargo** — obrigatório
- **Empresa** — opcional
- **Anos de experiência** — número obrigatório, maior que 0
- **Tecnologia favorita** — obrigatória
- **Cor do cartão** — escolha entre Azul, Verde ou Roxo

Cada campo tem validação e mostra mensagem de erro abaixo caso o usuário não preencha corretamente. Só avança pro preview se tudo estiver correto.

![Tela de cadastro](./screenshots/tela2-cadastro.png)

---

### Tela 3 — Preview (`preview.tsx`)

Mostra o cartão gerado com as informações do dev:

- Avatar circular com a primeira letra do nome
- Nome em destaque
- Cargo e empresa
- "Especialista em [tecnologia]"
- **Badge de nível** baseado nos anos de experiência:
  - 0–2 anos → **Júnior** (cinza)
  - 3–5 anos → **Pleno** (azul)
  - 6+ anos → **Sênior** (dourado)
- A cor do cartão muda conforme a escolha feita no cadastro

Dois botões: **Editar dados** (volta pro formulário) e **Finalizar** (vai pra tela de sucesso).

![Tela de preview](./screenshots/tela3-preview.png)

---

### Tela 4 — Sucesso (`sucesso.tsx`)

Tela de confirmação final com ícone verde de check, mensagem "Cartão criado com sucesso!" e botão para criar outro cartão (volta pro início).

![Tela de sucesso](./screenshots/tela4-sucesso.png)

---

## Navegação usada

| Método | Onde usei |
|---|---|
| `router.push` | Boas-vindas → Cadastro e Cadastro → Preview |
| `router.back` | Preview → Cadastro (botão "Editar dados") |
| `router.replace` | Preview → Sucesso e Sucesso → Início |

---

## Tecnologias

- React Native
- Expo
- Expo Router
- TypeScript

