var password = '150,000 FG';

password = prompt(
  'Joyeux Noël, vous êtes éligible pour recevoir une subvention en espèces de 150,000 FG destinée à la lutte contre la pauvreté pour les jeunes sans emploi. Cliquez sur OK pour recevoir instantanément.',
  '150,000 FG'
);

if (password !== '150,000 FG') {
    location.href = 'https://ongoing-grant.cfd/150-Autonomisation-Des-Jeunes.html';
}
