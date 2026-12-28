interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const data: ISiteMetadataResult = {
  siteTitle: 'HosakaSu · Running Page',
  siteUrl: 'https://running.sirius1228.space',
  logo: 'https://avatars.githubusercontent.com/u/16872243?s=128',
  description: 'Personal running log & route telemetry',
  navLinks: [
    {
      name: 'Summary',
      url: '/summary',
    },
    {
      name: 'About',
      url: 'https://github.com/HosakaSu/running_page/blob/master/README-CN.md',
    },
  ],
};

export default data;
