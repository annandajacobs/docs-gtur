# Documentação do GTur (Doc as Code)

Site de documentação técnica do **GTur**, sistema web de turismo de Maceió, construído com [Docusaurus](https://docusaurus.io/) e publicado no GitHub Pages.

## Executar localmente

```bash
npm install
npm run start
```

O site abre em `http://localhost:3000/docs-gtur/`.

## Gerar o build de produção

```bash
npm run build
npm run serve
```

## Publicação

A cada `git push` na branch `main`, o workflow `.github/workflows/deploy.yml` gera o build e publica o site no GitHub Pages.

## Autora

Annanda Lopes Jacobs — IFAL Campus Maceió.
