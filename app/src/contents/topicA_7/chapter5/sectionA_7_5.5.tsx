import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1 } from '../figures/Figures';

export default function SchnorrSignature() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">DSA と ECDSA は、広く使われていますが、安全性を、離散対数問題の困難性だけから、証明することができません。これに対して、シュノア署名（Schnorr signature）は、離散対数問題の困難性から、ランダムオラクルモデルで、証明できます。さらに、構造が単純で、署名が短く、複数の署名を足し合わせることもできます。</p>

            <p className="leading-relaxed">シュノア署名は、もともと、「秘密を知っていることを、秘密を明かさずに証明する」識別プロトコルから作られます。この節では、まず、このプロトコルを定義して、3 つの性質（完全性、特別健全性、ゼロ知識性）を示します。そのうえで、フィアット＝シャミア変換で、対話を署名に変えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュノア識別プロトコル</h2>

            <ContentBox type="definition" title="Definition 5.5-1 (シュノア識別プロトコル)">
                <p><InlineMath math="G" /> を生成元 <InlineMath math="g" /> をもつ位数 <InlineMath math="q" /> の巡回群とし、証明者の秘密を <InlineMath math="x \in \mathbb{Z}_q" />、公開値を <InlineMath math="y = g^x" /> とする。<b>シュノア識別プロトコル</b>は、次の 3 回のやりとりである。</p>
                <p>(1) 証明者は、一様な <InlineMath math="k \in \mathbb{Z}_q" /> を選び、<InlineMath math="R = g^k" /> を送る。</p>
                <p>(2) 検証者は、一様な<b>チャレンジ</b> <InlineMath math="c \in \mathbb{Z}_q" /> を送る。</p>
                <p>(3) 証明者は、<InlineMath math="s = k + cx \bmod q" /> を返す。</p>
                <p>検証者は、</p>
                <BlockMath math="g^s = R \cdot y^c" />
                <p>が成り立つなら、受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (小さな群でのプロトコル)">
                <p><InlineMath math="\langle 4 \rangle \subset \mathbb{Z}_{23}^{\times}" />（位数 <InlineMath math="q = 11" />）、<InlineMath math="g = 4" />、秘密 <InlineMath math="x = 6" />、公開値 <InlineMath math="y = 4^6 = 2" /> とする。証明者が <InlineMath math="k = 4" /> を選ぶと、<InlineMath math="R = 4^4 \bmod 23 = 3" /> である。検証者が <InlineMath math="c = 2" /> を送ると、証明者は <InlineMath math="s = 4 + 2 \cdot 6 = 16 \equiv 5 \pmod{11}" /> を返す。</p>
                <p className="mt-2">検証者は、<InlineMath math="g^s = 4^5 \bmod 23 = 12" /> と、<InlineMath math="R y^c = 3 \cdot 2^2 = 12" /> が等しいことを確かめて、受理する。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>Example 5.5-1 のシュノア識別プロトコル。証明者が <InlineMath math="R = 3" /> を送り、検証者が <InlineMath math="c = 2" /> を返し、証明者が <InlineMath math="s = 5" /> を返す。検証者は <InlineMath math="g^s = R y^c = 12" /> を確かめる。</>}>
                <Fig5_5_1 />
            </Figure>

            <p className="leading-relaxed">この識別プロトコルには、3 つの性質があります。1 つ目は、正直な証明者が、必ず受理される<b>完全性</b>です。2 つ目は、秘密を知らない証明者は、受理されないという<b>健全性</b>で、ここでは、強い形の「特別健全性」を使います。3 つ目は、検証者が、やりとりから、秘密について何も学ばないという<b>ゼロ知識性</b>です。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (シュノア識別プロトコルの性質)">
                <p>シュノア識別プロトコルは、次の性質をもつ。</p>
                <p>(1) 完全性：正直な証明者は、必ず受理される。</p>
                <p>(2) 特別健全性：同じ <InlineMath math="R" /> に対する、異なるチャレンジ <InlineMath math="c \ne c'" /> の 2 つの受理される応答 <InlineMath math="s, s'" /> から、秘密 <InlineMath math="x" /> が求まる。</p>
                <p>(3) 正直な検証者に対するゼロ知識性：検証者の見る、やりとりの記録 <InlineMath math="(R, c, s)" /> の分布は、秘密 <InlineMath math="x" /> を知らずに、作ることができる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="g^s = g^{k + cx} = g^k (g^x)^c = R y^c" /> である。</p>
                <p className="mt-2">(2) 2 つの受理される応答について、<InlineMath math="g^s = R y^c" />、<InlineMath math="g^{s'} = R y^{c'}" /> が成り立つ。辺ごとに割ると、<InlineMath math="g^{s - s'} = y^{c - c'}" /> である。<InlineMath math="c - c'" /> は <InlineMath math="q" /> を法として逆元をもつ（<InlineMath math="q" /> は素数）ので、<InlineMath math="y = g^{(s - s')/(c - c')}" /> で、</p>
                <BlockMath math="x = \frac{s - s'}{c - c'} \bmod q" />
                <p>が求まる。</p>
                <p className="mt-2">(3) 本物のやりとりでは、<InlineMath math="c" /> は一様で、<InlineMath math="k" /> が一様なので、<InlineMath math="s = k + cx" /> も一様であり、<InlineMath math="R = g^s y^{-c}" /> で決まる。そこで、シミュレータは、<InlineMath math="c, s \in \mathbb{Z}_q" /> を一様に選び、<InlineMath math="R = g^s y^{-c}" /> とする。<InlineMath math="(R, c, s)" /> の分布は、本物と一致する。この作り方は、<InlineMath math="y" /> だけを使い、<InlineMath math="x" /> を使わない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特別健全性を、先ほどの例で確かめます。同じ <InlineMath math="R" /> に対して、2 通りのチャレンジを受けたとして、秘密を取り出します。</p>

            <ContentBox type="example" title="Example 5.5-2 (特別健全性による秘密の抽出)">
                <p>Example 5.5-1 の <InlineMath math="k = 4" />、<InlineMath math="R = 3" /> で、<InlineMath math="c = 2" /> のとき <InlineMath math="s = 5" />、<InlineMath math="c' = 7" /> のとき <InlineMath math="s' = 4 + 7 \cdot 6 = 46 \equiv 2 \pmod{11}" /> である。</p>
                <p className="mt-2">抽出する側は、<InlineMath math="x = (5 - 2)(2 - 7)^{-1} = 3 \cdot (-5)^{-1} \pmod{11}" /> を計算する。<InlineMath math="-5 \equiv 6" /> で、<InlineMath math="6^{-1} = 2" />（<InlineMath math="6 \cdot 2 = 12 \equiv 1" />）なので、<InlineMath math="x = 3 \cdot 2 = 6" /> となり、秘密が取り出せる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シュノア署名</h2>

            <p className="leading-relaxed">識別プロトコルでは、チャレンジ <InlineMath math="c" /> を検証者が選びます。これを、「文書とコミットメント <InlineMath math="R" /> のハッシュ値」で置き換えれば、対話なしで、文書に結びついた署名になります。この変換を、フィアット＝シャミア変換（Fiat–Shamir transform）といいます。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (シュノア署名)">
                <p>Definition 5.5-1 の群と鍵（署名鍵 <InlineMath math="x" />、検証鍵 <InlineMath math="y = g^x" />）、ハッシュ関数 <InlineMath math="H : \{0,1\}^* \to \mathbb{Z}_q" /> を使う。<b>シュノア署名</b>は、次のとおり構成される。</p>
                <p>(1) 署名：一様な <InlineMath math="k" /> を選び、<InlineMath math="R = g^k" />、<InlineMath math="c = H(R \| m)" />、<InlineMath math="s = k + cx \bmod q" /> を計算して、署名を <InlineMath math="(R, s)" /> とする。</p>
                <p>(2) 検証：<InlineMath math="c = H(R \| m)" /> を計算し、<InlineMath math="g^s = R y^c" /> なら受理する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 (小さな群でのシュノア署名)">
                <p>Example 5.5-1 の群で、<InlineMath math="k = 3" /> として、文書 <InlineMath math="m" /> に署名する。<InlineMath math="R = 4^3 \bmod 23 = 18" /> である。<InlineMath math="H(R \| m) = 7" /> と仮定すると、<InlineMath math="c = 7" /> で、<InlineMath math="s = 3 + 7 \cdot 6 = 45 \equiv 1 \pmod{11}" /> である。署名は <InlineMath math="(R, s) = (18, 1)" /> となる。</p>
                <p className="mt-2">検証では、<InlineMath math="g^s = 4^1 = 4" /> と、<InlineMath math="R y^c = 18 \cdot 2^7 = 18 \cdot 13 = 234 \equiv 4 \pmod{23}" /> が等しいので、受理される。</p>
            </ContentBox>

            <p className="leading-relaxed">この署名の安全性は、離散対数問題の困難性に帰着できます。証明の核心は、攻撃者を 2 回実行して、同じ <InlineMath math="R" /> に対する、異なるチャレンジの応答を得る「フォーキング」です。これで、Theorem 5.5-1 の特別健全性が使えます。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (シュノア署名の安全性)">
                <p>離散対数問題が困難であるとする。ランダムオラクルモデルで、シュノア署名は、選択文書攻撃のもとで存在的偽造不可能である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>偽造に成功する攻撃者 <InlineMath math="\mathcal{A}" /> から、離散対数問題 <InlineMath math="y = g^x" /> を解く <InlineMath math="\mathcal{B}" /> を作る。<InlineMath math="\mathcal{B}" /> は、<InlineMath math="y" /> を検証鍵として <InlineMath math="\mathcal{A}" /> に渡す。署名オラクルへの問い合わせは、<InlineMath math="x" /> を使わずに答える。<InlineMath math="c, s" /> を先に選び、<InlineMath math="R = g^s y^{-c}" /> と置き、ハッシュオラクルの値を <InlineMath math="H(R \| m) = c" /> とプログラムする（Theorem 5.5-1 (3) と同じ作り方）。</p>
                <p className="mt-2"><InlineMath math="\mathcal{A}" /> が、新しい文書 <InlineMath math="m^*" /> に対する、有効な署名 <InlineMath math="(R^*, s^*)" /> を出力したとする。有効なら、<InlineMath math="\mathcal{A}" /> は、オラクルに <InlineMath math="R^* \| m^*" /> を問い合わせているはずである（問い合わせずに <InlineMath math="c" /> を当てる確率は <InlineMath math="1/q" /> で無視できる）。<InlineMath math="\mathcal{B}" /> は、同じ乱数で <InlineMath math="\mathcal{A}" /> をもう一度実行し、この問い合わせの応答 <InlineMath math="c" /> だけを、別の値 <InlineMath math="c'" /> に変える（フォーキング補題：成功確率が <InlineMath math="\varepsilon" /> なら、2 回とも成功する確率は、およそ <InlineMath math="\varepsilon^2 / q_H" /> 以上）。2 回の実行で、同じ <InlineMath math="R^*" /> に対する <InlineMath math="(c, s)" /> と <InlineMath math="(c', s')" /> が得られ、Theorem 5.5-1 (2) から、<InlineMath math="x = (s - s')/(c - c')" /> が求まる。</p>
                <p className="mt-2">離散対数問題が困難なので、<InlineMath math="\varepsilon^2 / q_H" /> は無視できる。したがって、<InlineMath math="\varepsilon" /> も無視できる。（フォーキング補題の厳密な証明は、省略する。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果について、補足を述べます。</p>

            <ContentBox type="remark" title="Ed25519 と BIP340">
                <p>シュノア署名の考え方は、実際の標準に取り入れられています。Ed25519 は、Curve25519 に同型な曲線上の、決定的なナンスを使うシュノア型の署名で、SSH や多くのソフトウェアで使われています。また、暗号通貨のビットコインの、2021 年のアップデート（Taproot）で採用された BIP340 も、シュノア署名です。</p>
                <p className="mt-2">シュノア署名は、複数の署名者の署名を足し合わせる「集約」が簡単にできます。<InlineMath math="s = s_1 + s_2" /> と、公開鍵 <InlineMath math="y = y_1 y_2" /> が整合するからです。ただし、安全に集約するには、公開鍵の偽装を防ぐ工夫（MuSig など）が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、シュノア識別プロトコルと、そのフィアット＝シャミア変換によるシュノア署名、その安全性の概略を学びました。これで、署名の章は終わりです。次の章では、暗号を使った、より高度なプロトコルを扱います。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シュノア識別プロトコルは、<InlineMath math="R = g^k" />、チャレンジ <InlineMath math="c" />、応答 <InlineMath math="s = k + cx" /> の 3 回のやりとりで、<InlineMath math="g^s = R y^c" /> を確かめる（Definition 5.5-1）。</li>
                    <li>完全性、特別健全性、ゼロ知識性をもつ（Theorem 5.5-1）。</li>
                    <li>チャレンジを <InlineMath math="H(R \| m)" /> に置き換えるフィアット＝シャミア変換で、シュノア署名が得られる（Definition 5.5-2）。</li>
                    <li>離散対数問題が困難なら、ランダムオラクルモデルで偽造不可能である（Theorem 5.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
