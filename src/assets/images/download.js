const fs = require('fs');
const https = require('https');
const path = require('path');

const images = {
  "logo.png": "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ0k4arsW8xE6JO2P5tsrEqyui42MspzsWnue6RN3rs6Q_0z_-A8vgN313f9RR_xxbl8xfznCiu2PlT9djU9cnerZC80JbQOF6y-NpfAfyKSDWbRu2qlWZfYBPpsMkZMenP1ExTaU3cwMJnDDJqouCUTzbziqr3iEDCsNfyaRjwWJu5TLuaYq3Br28lI1ZE6ARhXaqhpLfyAQUjgNUvqQDlVfeZxq5AdGYKVElBmrnsKeaAtY8l1oORVVqTJ3rjYX3Df3PIsjXpw",
  "hero.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuCQe30TtUIn4T6eM47J9e_BckfSOfUzgP-obWKu3fUXFCTIa5SU_OkcJIjwjK3CIeu2gWI4IP-01WFYTKL68WXOu7bwp3ZG18a9Iy3vEaBLy9LklS4C_s6dZ6ca08Lsvqx5yXRrqO5JFPswwQeJ9yBGXYntWYDaMVFvzj7v003nH8OF2u2mVGcKJPsZWkl4qcRIzK5skctWMK_X0NfcUT_9PvlaWxzDe-U5XeGiLZ5D-5PRCB65GwNiqNcUruX58yeg-HE2TqlvWw",
  "category_jamdani.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuAYLaJBc274QZpFYXvgoAUujkKQZIRe0EDdM6c7np9257_gkrYgEv1cKeAXnVoLQ7-VqdgRS91hUj5-A_1QDXPiTzZ2FVrx3fhgTep7d955I2ofG8J65BPkgCWuutDpckfmPYjUC6g4FD8XeOhDEoe0GJLKlisT95VfjGIag4N-RSSE1K4fYlhRN8r_wnq13B-nL-918cBVhcsKVz656MkOI3W7GNexyuhXG0eynF_-fr0HsGiufDDIsX9MXUR37TW0LN6uoONvmQ",
  "category_silk.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuB7B8LU4n6s-MOnzMTonnUQsEs9P-MXSb5aGbcWwIY2LIHP-vdFqw9gkbs0EjLmkgmppfjoH0GuKglc3OLQ41hgFqf23dK_ugJ1VFswVWuj3TSzidAMsCJPtk80ooj7Jf8zHWTMD0-Bn0b341PtS6PwJ-hT14KRn0g2cYIum1woYW7ot2TjSbaF972OfBCdrgreubhrW3P_cBgdB0Ema89-zoBCrZUbpgOsHZQvR9zTc2yeYDwjUXnk35IxehuWAb4K8LBAsNpn0w",
  "category_muslin.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuDSNYSt_rV4JS54cPJ_O1IQTaJe0A5GVH2ZY093sYjqLgBt_ZB48sH-pMWU0hO2KfTsRtrFXLT9p4TIILGtWP-KAwXWkOwMN1ooXkVkRSo_eyNHFLwDc4bLe6UVrvFM_8edV3PdD7luPMUxxS8_ayP_0Bly-c80yfzdoWmbr4kUNfqnBydF059IF3OJu0QS5SDUZsv8Vg9lXg06Y8XHnnuBOcIi8uCPYTfBwH7ifLu344SPOUQVNTv0ABapEGVe3Vc0a9FYfQG0TA",
  "category_cotton.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuBdl794alIemFk7x3Ykm2pydHZ7DeqEsYDu8weprtiiUMSc1owp9u3mEkxZe3VmzWw3OFi5foa2Vl4aITTdQ0NvxhUivmnxVrCjm_6tmdsF971haUJ2HxaZijAsQETrGXTlm-z4bt1nQdiKlR7jeXsT1lnVQYs3p-JquVBN14IK9h8--GRIanex3X-U_ePNcPJuaT8ruIlsXW83Idg_ZcbN16h3y4Aq8bI2zdztyxulxVwqQVHPuHPZkBmrMMjHQjPSSmvLY2Sl0w",
  "offer_jamdani.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuD65QQuIs8zHbsxwDW3dF2gE8bWcLIV7uc_U6BpLugpMImnT1b_4au2n1qKWGAOXhYu_yN6RlQoJPw9iUbtnH4STWT76CkfoqmQ_glkh4lYsHj-N_kbf4otokYuwPV13gFww9oCbBEEG-dZSi8L9uh2D184l-5QxZhYvH5kRdkFFjcxfZqcHBSxtNVxW48nS4ge2bXrBCXqwvT6d14yNRqGY2D8a8L2bkDYXXzPp7JD1kIo5p2iIK0hIDothzcqndAVZ9CoBQZ3Kg",
  "offer_silk.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuC1zTZi0Tz-MeBjY4Xe2OLW8q1ymuiXwMWdKZOxasGZd50A8fUyDhEGm4VOqsKueyxGRa3_5ZYi_jbx3FjNbVhxM-sHu6h59GHa_XPZxJvdjZePsZYjfzF5UFX4rnFtGJAVaFdc4GBYj4yg4-I6shFIUktyJRz91e4GXlSKA1MBsQHlDGuLsfEb1joRnpYtkLQ21bkB2Gg4OfpH9MintGhQ8TCRYoRcORY2H9MOavXaLdCWOYlq0gtjkYishHexoVRkvlhAMIPvWA",
  "offer_cotton.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuAFt1shM1799kK6AzDlPBMISjDXw30Khi6AN5ySCiJPqjFNGWvbsmTLVK_sZbLr8bQgSKUIu6pYgUGziSUpZU7q-NDFlE-AeGxCIjsDMYZnACHAYWG1-3V28Erck1TuxfalUO_dSavn-w2gqP_Nxbd8lcy7jaJWEVrNRN-mVVe14VUc59Mi0WFeCqmiB85Kdj3bvZO481c4GPg7iOPrizzhqGUkxUWD7RqR8K8NHmXlaWnPrh4wcWJL3jhX9zvkuz2hSTOJZj1I1w",
  "product_ivory.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuAdTOAnu0wOd06oZUtF1wzDScE9MeVB00X4v1Ij5H2zCDvPhfmPhe4I5yLMMsamg32B7LPV0H-zO8U8vWwIfJsHAID-Hzuvnd8CGasdRmYHLJXGFhBhSPYSp7NtB1UmQneRiu5ohLdydnyuMFad_kiDiJTJsGY9zmxnWw1RWMS1mC_E-8ATzTRpIh3-Oap8W41LppLiMnFV0x5-jx5xKFe2FtYZJXOPnviySjTHuTsWwiXhJgYmjYMiPW6ZEtok5O8ng1VRQ4-Flw",
  "product_purple.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuA7tbbWuI6QdyL9g8azhuUMBF7KHcocP3uDI5WVwI5iCqibvtiExlk2x3tGeyfROjtjLH7SHq8RodnpJBUhBYoDSEEFFLhyRP9eBhyLEB6S09KvAong6hZWrpVBCG3BeLclorVYXFcbRX2PNeEJux9xq9fQvSYdHyBcb7Fc6WWKtGlu3-N1r_28IpNzwoSbt_mX2RHF7jBUZRCWFvJTgzlV3pHKOnELEHzY2IMKHs7wy1FAioi0U9bGg_YrRXeTvKlyw2hleeGg2Q",
  "product_teal.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuCDLgiBsW___5q3aEovkIYNgr8ppU1Z8Axa11RtrsPkAY2DFKWaB5KuAdwP3e25TWMkVphXinXO2xahTfBl80-SlW4vpHa73MLrM32glA_dPUWWCzXb3x-NUC7XSM_RiofxigzMDTQ_6JOzKkBPW_IMW-EfM9-9TW3gLhP-QXkNmcTMzfMHGM6SrN5PdK-CNAWpxq5CHK-dYBDsIKwBtqyaQ6jM4LuIr67vDiEnl3wJIlUq3By31GObCvrPDQQPixjPX9eWQSkfPg",
  "product_earthy.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuClKeojMWTR_oyMWABOvC1OLJy5KaDw3xpyqrtDcMuNXgMSVIhzXFmEy3tsmRgdkDfjxB2YkY4uk4-rekjEGQuO7Zm03lAvAh8F_t-Q0_2H9up0GNUS0O_GQz0I08-5dRcBBzIcLVpL6zyrBN35945reIUtTM_FCWgHuf65T063jxrmyOQFwbfCNCJbyxL60vFqsAcf5RrCF-h3os27NmBhQFqglfp_H9swuaiXsvRjdu1t2Iep9DLyu2GeCh7kN7WbUaIBLU0T0w",
  "bridal_banner.jpg": "https://lh3.googleusercontent.com/aida-public/AB6AXuAYIURZLeJOMeF1HnzFCdMRb2P7_x91BtnOWSywAYmrCNnRlWzhbKIjGxVXtPOm3GtCsqt_NRzQzj4qqI6WvYwyYTVp1l6-DA4k8dtc1-f6NsJn3tn0R1IiJ4OLwsIXjcJTcLkXyQ4EWxkjoWRJttfWd2Q1IZVWjqBr6P4LS9VD5Wpi0pVvjUALLevD3zNA0xgcc0C1fB4L4l7RqP5t-u1JMpYSHpLQcIVlAvLZwZ1PLHFraqlr0f4M9aGx7vSRw91IHeBrbfxSDg"
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  for (const [name, url] of Object.entries(images)) {
    const dest = path.join(__dirname, name);
    console.log(`Downloading ${name}...`);
    try {
      await download(url, dest);
      console.log(`Success: ${name}`);
    } catch (e) {
      console.error(`Error ${name}:`, e.message);
    }
  }
}

run();
