import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LweProblemDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見た格子の問題は、幾何学的で、直観的に分かりやすい一方、暗号の構成には、使いにくい形をしています。暗号に使うには、「秘密の鍵を埋め込んだ、ランダムに見える問題の例」を、たくさん作れる形が便利です。この目的に合うのが、誤差つき学習（Learning With Errors、LWE）問題で、2005 年にレゲヴ（Regev）が導入しました。</p>

            <p className="leading-relaxed">LWE 問題は、ごく単純な形をしています。秘密のベクトル <InlineMath math="s" /> について、線形方程式 <InlineMath math="\langle a, s \rangle = b" /> を、多数集めたものを、解く問題です。ただし、各方程式には、小さな誤差が加わっています。この「小さな誤差」が、問題を劇的に難しくします。この節では、LWE 問題を定義し、誤差がないと簡単に解けることを見て、2 つの版（探索版と識別版）の関係を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">LWE 分布</h2>

            <ContentBox type="definition" title="Definition 7.2-1 (LWE 分布と LWE 問題)">
                <p>整数 <InlineMath math="n" />、素数 <InlineMath math="q" />、秘密 <InlineMath math="s \in \mathbb{Z}_q^n" />、誤差の分布 <InlineMath math="\chi" />（<InlineMath math="\mathbb{Z}_q" /> 上の、0 の近くに集中した分布）を固定する。<b>LWE 分布</b> <InlineMath math="A_{s, \chi}" /> は、次の組 <InlineMath math="(a, b)" /> の分布である。一様な <InlineMath math="a \in \mathbb{Z}_q^n" /> と、<InlineMath math="e \leftarrow \chi" /> に対して、</p>
                <BlockMath math="b = \langle a, s \rangle + e \bmod q" />
                <p>(1) <b>探索 LWE</b>：<InlineMath math="A_{s, \chi}" /> から多数の標本を得て、<InlineMath math="s" /> を求める。</p>
                <p>(2) <b>識別 LWE</b>：多数の組 <InlineMath math="(a_i, b_i)" /> が、<InlineMath math="A_{s, \chi}" /> からの標本か、<InlineMath math="\mathbb{Z}_q^n \times \mathbb{Z}_q" /> の一様な標本かを、見分ける。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (4 個の標本)">
                <p><InlineMath math="n = 2" />、<InlineMath math="q = 17" />、<InlineMath math="s = (3, 5)" />、誤差を <InlineMath math="\{-1, 0, 1\}" /> から選ぶとする。次の 4 個の標本を作る。</p>
                <BlockMath math="\begin{aligned} a_1 = (1, 2):&\ \langle a_1, s \rangle = 13,\ e_1 = 1,\ b_1 = 14, \\ a_2 = (4, 7):&\ \langle a_2, s \rangle = 47 \equiv 13,\ e_2 = -1,\ b_2 = 12, \\ a_3 = (2, 3):&\ \langle a_3, s \rangle = 21 \equiv 4,\ e_3 = 0,\ b_3 = 4, \\ a_4 = (6, 1):&\ \langle a_4, s \rangle = 23 \equiv 6,\ e_4 = 1,\ b_4 = 7 \end{aligned}" />
                <p>見えるのは、<InlineMath math="(a_i, b_i)" /> だけで、<InlineMath math="s" /> と <InlineMath math="e_i" /> は、見えない。</p>
            </ContentBox>

            <p className="leading-relaxed">誤差がなければ、LWE 問題は、ただの連立 1 次方程式です。高校で習うガウスの消去法で、多項式時間で解けます。誤差が、問題を難しくしているのです。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (誤差のない場合)">
                <p>誤差のない標本 <InlineMath math="(a_i, \langle a_i, s \rangle)" /> が、<InlineMath math="n" /> 個あり、係数行列 <InlineMath math="(a_1, \ldots, a_n)" /> が <InlineMath math="\mathbb{Z}_q" /> 上で正則ならば、ガウスの消去法で、<InlineMath math="s" /> が求まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> 個の方程式 <InlineMath math="\langle a_i, s \rangle = b_i" /> は、<InlineMath math="n" /> 変数の連立 1 次方程式で、係数行列 <InlineMath math="A" /> が正則なので、<InlineMath math="s = A^{-1} b" /> が一意に決まる。<InlineMath math="q" /> が素数で、<InlineMath math="\mathbb{Z}_q" /> は体なので、消去法の各ステップで、逆元が使える。計算量は <InlineMath math="O(n^3)" /> 回の体の演算である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 7.2-2 (誤差を 0 にして解く)">
                <p>Example 7.2-1 の標本 1 と 2 から、誤差を除いた方程式は、</p>
                <BlockMath math="s_1 + 2 s_2 \equiv 13, \qquad 4 s_1 + 7 s_2 \equiv 13 \pmod{17}" />
                <p>である。第 1 式の 4 倍を第 2 式から引くと、<InlineMath math="-s_2 \equiv 13 - 52 = -39" /> で、<InlineMath math="s_2 \equiv 39 \equiv 5" />。第 1 式に戻して、<InlineMath math="s_1 = 13 - 10 = 3" />。秘密 <InlineMath math="s = (3, 5)" /> が、復元できた。</p>
            </ContentBox>

            <p className="leading-relaxed">誤差が加わると、同じ消去法は、まったく違う答えを出します。わずか 1 の誤差でも、消去の過程で係数が掛け合わされて、誤差が増幅されるからです。</p>

            <ContentBox type="example" title="Example 7.2-3 (誤差があると、解がずれる)">
                <p>同じ消去法を、誤差のある標本 <InlineMath math="b_1 = 14" />、<InlineMath math="b_2 = 12" /> に適用する。</p>
                <BlockMath math="s_1 + 2 s_2 \equiv 14, \qquad 4 s_1 + 7 s_2 \equiv 12 \pmod{17}" />
                <p>第 1 式の 4 倍を引いて、<InlineMath math="-s_2 \equiv 12 - 56 = -44" />、<InlineMath math="s_2 \equiv 44 \equiv 10" />。そして、<InlineMath math="s_1 = 14 - 20 = -6 \equiv 11" />。得られた <InlineMath math="(11, 10)" /> は、本当の秘密 <InlineMath math="(3, 5)" /> から、大きくずれている。誤差は 1 でも、解は、まったく別のものになった。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">探索と識別</h2>

            <p className="leading-relaxed">LWE 問題には、秘密 <InlineMath math="s" /> を求める探索版と、標本が LWE 分布からのものか一様なものかを見分ける識別版があります。暗号の安全性の証明には、識別版が使いやすく、問題としての難しさを論じるには、探索版が自然です。この 2 つは、本質的に同じ難しさです。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (探索から識別への帰着)">
                <p><InlineMath math="q" /> が素数で、<InlineMath math="n" /> の多項式以下であるとする。識別 LWE を解く多項式時間のアルゴリズムがあれば、探索 LWE を解く多項式時間のアルゴリズムが作れる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>識別アルゴリズム <InlineMath math="\mathcal{D}" /> が、あるとする。秘密 <InlineMath math="s" /> の第 1 成分 <InlineMath math="s_1" /> を、<InlineMath math="g \in \mathbb{Z}_q" /> と推測して、各標本 <InlineMath math="(a, b)" /> を、次の標本に変換する。一様な <InlineMath math="r \in \mathbb{Z}_q" /> を選び、</p>
                <BlockMath math="(a, b) \mapsto \bigl(a + (r, 0, \ldots, 0),\ b + r g\bigr)" />
                <p>とする。推測が正しい（<InlineMath math="g = s_1" />）とき、変換後の標本は、同じ秘密 <InlineMath math="s" /> の LWE 分布の標本である（<InlineMath math="\langle a + (r, 0, \ldots), s \rangle = \langle a, s \rangle + r s_1" /> が、<InlineMath math="b + rg" /> から誤差 <InlineMath math="e" /> だけ離れている）。推測が間違い（<InlineMath math="g \ne s_1" />）のときは、変換後の標本の誤差は <InlineMath math="e + r(g - s_1)" /> で、<InlineMath math="r" /> が一様なので、<InlineMath math="b" /> は一様になる。</p>
                <p className="mt-2">したがって、<InlineMath math="\mathcal{D}" /> を使えば、<InlineMath math="g" /> の正誤が識別できる。<InlineMath math="g" /> は <InlineMath math="q" /> 通りしかなく、<InlineMath math="q" /> が多項式以下なので、全部試して、<InlineMath math="s_1" /> が決まる。他の成分も、同様に求める。（識別アルゴリズムの成功確率の増幅などの細部は、省略する。）</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この変換を、Example 7.2-1 の標本で、実際に計算してみます。</p>

            <ContentBox type="example" title="Example 7.2-4 (標本の変換)">
                <p>Example 7.2-1 の標本 <InlineMath math="(a, b) = ((1, 2), 14)" /> に、<InlineMath math="r = 4" />、推測 <InlineMath math="g = 3" />（正しい <InlineMath math="s_1 = 3" />）を適用する。変換後は、<InlineMath math="a' = (1 + 4, 2) = (5, 2)" />、<InlineMath math="b' = 14 + 4 \cdot 3 = 26 \equiv 9" /> である。</p>
                <p className="mt-2"><InlineMath math="\langle a', s \rangle = 15 + 10 = 25 \equiv 8" /> なので、<InlineMath math="b' - 8 = 1" /> で、元の誤差 <InlineMath math="e_1 = 1" /> と一致する。変換後の標本も、同じ分布に従っている。</p>
                <p className="mt-2">推測が間違い（<InlineMath math="g = 5" />）の場合は、<InlineMath math="b' = 14 + 20 = 34 \equiv 0" /> で、<InlineMath math="b' - 8 = -8 \equiv 9" />。誤差が <InlineMath math="e + r(g - s_1) = 1 + 4 \cdot 2 = 9" /> となり、小さな誤差ではなくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="量子計算機に対する耐性と、最悪時困難性">
                <p>ショアのアルゴリズムは、素因数分解と離散対数問題を、量子計算機で、多項式時間で解きます。しかし、LWE に対して、有効な量子アルゴリズムは、知られていません。LWE が、耐量子暗号の基盤とされる理由です。</p>
                <p className="mt-2">レゲヴは、もう 1 つ重要な結果を示しました。適切な誤差の分布のもとで、LWE を解くことが、格子の最悪の場合の問題（SIVP や GapSVP の近似）を、量子アルゴリズムで解くことに、帰着されます。つまり、ランダムな LWE の問題が、格子問題のどの例についても難しいことを意味します。素因数分解や離散対数にはない、この「最悪時から平均時への帰着」が、LWE の信頼性を支えています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、LWE 問題を定義し、誤差がないと簡単に解けること、誤差の増幅、探索と識別の関係を調べました。次の節では、LWE を使って、公開鍵暗号を構成します。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>LWE 分布は、<InlineMath math="(a, \langle a, s \rangle + e)" /> で、探索版は <InlineMath math="s" /> を求め、識別版は一様な標本と見分ける（Definition 7.2-1）。</li>
                    <li>誤差がなければ、ガウスの消去で <InlineMath math="s" /> が求まる（Proposition 7.2-1）。</li>
                    <li>誤差が小さくても、消去で得た解は、元の <InlineMath math="s" /> から大きくずれる（Example 7.2-3）。</li>
                    <li><InlineMath math="q" /> が素数で多項式以下のとき、識別 LWE が解ければ、探索 LWE も解ける（Theorem 7.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
