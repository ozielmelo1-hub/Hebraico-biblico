# Hebraico Bíblico — Curso do básico ao avançado

Plataforma de estudos independente, responsiva e acessível pelo navegador.

## Publicação

Este repositório usa GitHub Actions para publicar o conteúdo estático no GitHub Pages. Em **Settings → Pages**, selecione **GitHub Actions** como fonte de publicação. O workflow é executado a cada atualização da branch `main`.

## Área do aluno e certificados

O projeto inclui login Supabase, sincronização individual do progresso, testes por aula e módulo e avaliação final. Para ativar o login e os certificados, siga o arquivo [SUPABASE_SETUP.md](SUPABASE_SETUP.md), execute [supabase/schema.sql](supabase/schema.sql) uma vez no projeto Supabase compartilhado e preencha `supabase-config.js` com o Project URL e a Publishable/anon key pública.

O certificado exige a conclusão das 48 aulas e nota mínima de 70% na avaliação final. É emitido pela plataforma independente e não equivale a diploma oficial.
