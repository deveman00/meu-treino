# Meu Treino

Diário de musculação em português, responsivo e sem dependências de build. A aplicação funciona localmente no navegador e pode sincronizar os dados privados entre dispositivos quando conectada a um projeto Supabase.

## Executar

Abra `index.html` em um navegador moderno. Para usar o Service Worker, notificações do sistema ou conectar ao Supabase, sirva os arquivos em `localhost` ou publique-os em uma origem HTTPS. Os dados locais ficam no armazenamento do navegador; limpar os dados do navegador pode removê-los.

## O que já funciona

- Criar, editar, duplicar e excluir rotinas; definir divisão, dias da semana, exercícios, séries, repetições, carga e descanso.
- Treino ativo com registro de carga, repetições, RIR, RPE e observações; descanso com pausa/retomada, reinício, pulo, som e vibração quando disponíveis. O tempo usa timestamps e continua correto ao navegar ou deixar a aba em segundo plano.
- Histórico detalhado e editável, volume calculado por série (carga × repetições), estatísticas, recordes por carga, frequência semanal e evolução do peso corporal.
- Biblioteca com mais de 90 exercícios comuns, agrupados pelos 11 grupos musculares nos seletores de rotina e treino ativo; cadastro de exercícios personalizados. O catálogo padrão é atualizado sem remover exercícios pessoais já salvos.
- Lembretes com Notification API quando autorizados. Sem um serviço de push, lembretes agendados só podem ser verificados enquanto o site estiver aberto; o navegador e o dispositivo também podem restringir notificações.
- Salvamento automático local, backup/restauração JSON e exportação CSV.
- Cadastro/login/recuperação via Supabase Auth e sincronização do documento de dados por usuário, após configurar a URL/chave pública e executar `schema.sql`.

Os exercícios da biblioteca são referências genéricas para facilitar a criação de rotinas. Não são registros de treino ou histórico fictícios.

## Configurar Supabase (opcional)

1. Crie um projeto no Supabase e execute [`schema.sql`](./schema.sql) no SQL Editor.
2. Em Configurações → Conta e sincronização, informe a URL do projeto (`https://<projeto>.supabase.co`) e a chave **anon/public**.
3. Crie uma conta ou entre. O app envia os dados do usuário autenticado à tabela `user_data`; as políticas RLS restringem cada linha ao `auth.uid()` correspondente.
4. Configure a confirmação de e-mail e os redirecionamentos de autenticação no painel do Supabase conforme o endereço publicado.

**Nunca use a chave `service_role` no navegador.** A configuração e a sessão ficam no armazenamento local do dispositivo. Faça backups periódicos.

## Notificações

O navegador solicitará permissão somente após a ação explícita “Ativar notificações”. A API exige HTTPS (exceto `localhost`) e suporte do navegador. O Service Worker auxilia a exibição/toque da notificação, mas este projeto não inclui um servidor de push; não promete alarmes quando a página estiver fechada.
