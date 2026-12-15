import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig41612 } from '../figures/Figures';

export default function SumsOfSquares() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の2節の理論を使うと、平方の和に関する古典的な定理が見通しよく証明できます。<InlineMath math="x^2 + y^2" /> で表せる素数はどれか、すべての自然数はいくつの平方数の和で書けるか、という問題です。前者はフェルマーが述べ、オイラーが証明しました。後者はラグランジュが解決しました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フェルマーの二平方定理</h2>

            <p className="leading-relaxed">素数の場合が基本になります。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (フェルマーの二平方定理)">
                <p>奇素数 <InlineMath math="p" /> が <InlineMath math="x^2 + y^2" />（<InlineMath math="x, y" /> は整数）の形に表せるための必要十分条件は、<InlineMath math="p \equiv 1 \pmod 4" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>平方数は法 <InlineMath math="4" /> で <InlineMath math="0" /> か <InlineMath math="1" /> だから、和は <InlineMath math="3" /> にならない。よって必要である。</p>
                <p className="mt-2"><InlineMath math="p \equiv 1 \pmod 4" /> とする。第1補充法則より <InlineMath math="u^2 \equiv -1 \pmod p" /> となる <InlineMath math="u" /> がある。<InlineMath math="b = 2u" /> は <InlineMath math="b^2 \equiv -4 \pmod{4p}" /> を満たすので、Proposition 6.1-3 より、<InlineMath math="p" /> は判別式 <InlineMath math="-4" /> の形式で真に表現される。その形式は正定値にとれる。<InlineMath math="h(-4) = 1" /> だから、この形式は <InlineMath math="x^2 + y^2" /> に同値で、<InlineMath math="x^2 + y^2" /> が <InlineMath math="p" /> を表現する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">十分性の証明は、存在を示すだけでなく、解を求める手順にもなっています。法 <InlineMath math="p" /> でのマイナス1の平方根を見つけ、そこから作った形式を簡約しながら、変換の行列を記録すればよいのです。小さい素数で実行してみます。</p>

            <ContentBox type="example" title="Example 6.3-1 (13の表し方)">
                <p><InlineMath math="p = 13" /> では <InlineMath math="5^2 = 25 \equiv -1" /> で、形式 <InlineMath math="(13, 10, 2)" /> が得られる。これは <InlineMath math="x^2 + y^2" /> に同値で、実際 <InlineMath math="13 = 2^2 + 3^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般の整数の場合は、素数の場合から組み立てます。鍵は、2平方和の積がまた2平方和になるという恒等式です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (二平方和の定理)">
                <p>正の整数 <InlineMath math="n" /> が <InlineMath math="x^2 + y^2" /> の形に表せるための必要十分条件は、<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数がすべて偶数回現れることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の恒等式により、表せる数の積は表せる。</p>
                <BlockMath math="\begin{aligned} &(a^2 + b^2)(c^2 + d^2) \\ &\quad = (ac - bd)^2 + (ad + bc)^2 \end{aligned}" />
                <p className="mt-2"><InlineMath math="2 = 1 + 1" />、<InlineMath math="p \equiv 1" /> の素数は Theorem 6.3-1、<InlineMath math="q^2 = q^2 + 0" />（<InlineMath math="q \equiv 3" />）が表せるので、条件は十分である。</p>
                <p className="mt-2">必要性を示す。<InlineMath math="q \equiv 3 \pmod 4" /> が <InlineMath math="x^2 + y^2" /> を割るとする。<InlineMath math="q \nmid y" /> ならば <InlineMath math="(x/y)^2 \equiv -1 \pmod q" /> となり、第1補充法則に反する。よって <InlineMath math="q" /> は <InlineMath math="x, y" /> をともに割り、<InlineMath math="n/q^2 = (x/q)^2 + (y/q)^2" /> である。帰納法により、<InlineMath math="q" /> の指数は偶数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、表せるかどうかが素因数分解だけで決まることを示しています。大きな整数では、素因数分解が難しいので、判定そのものも難しくなります。指数の条件の使い方を、2つの数で確認します。</p>

            <ContentBox type="example" title="Example 6.3-2 (325と21)">
                <p><InlineMath math="325 = 5^2 \cdot 13" /> は <InlineMath math="1^2 + 18^2 = 6^2 + 17^2 = 10^2 + 15^2" /> と表せる。<InlineMath math="21 = 3 \cdot 7" /> は <InlineMath math="3" /> が1回だけ現れるので表せない。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<>半径 <InlineMath math="5" /> の円周上の格子点。<InlineMath math="25" /> を2つの平方の和に表す方法に対応する。</>}>
                <Fig41612 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラグランジュの四平方定理</h2>

            <p className="leading-relaxed">平方数を4個まで使えば、すべての自然数が表せます。まず、積に関する恒等式と、素数の場合の準備をします。</p>

            <ContentBox type="lemma" title="Lemma 6.3-1 (オイラーの四平方恒等式)">
                <p>4平方和の積は4平方和である。<InlineMath math="\displaystyle z_1 = \sum_i a_i b_i" /> と</p>
                <BlockMath math="\begin{aligned} z_2 &= a_1 b_2 - a_2 b_1 + a_3 b_4 - a_4 b_3, \\ z_3 &= a_1 b_3 - a_3 b_1 + a_4 b_2 - a_2 b_4, \\ z_4 &= a_1 b_4 - a_4 b_1 + a_2 b_3 - a_3 b_2 \end{aligned}" />
                <p className="mt-2">により、<InlineMath math="\displaystyle \sum a_i^2 \sum b_i^2 = \sum z_i^2" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を展開すると、平方の項は <InlineMath math="a_i^2 b_j^2" /> の16個がちょうど1回ずつ現れる。交差項は、符号が反対の組が打ち消し合ってすべて消える。これは四元数のノルムの乗法性にあたる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">四元数を知っていれば、この恒等式は、積のノルムがノルムの積になるという性質を成分で書いたものです。2平方和の恒等式が、複素数の絶対値の乗法性だったことと対応しています。次の補題は、素数の倍数を4平方和で表す出発点を与えます。</p>

            <ContentBox type="lemma" title="Lemma 6.3-2 (素数を法とする解)">
                <p>奇素数 <InlineMath math="p" /> に対して、<InlineMath math="x^2 + y^2 + 1 \equiv 0 \pmod p" /> となる <InlineMath math="0 \leq x, y \leq (p-1)/2" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 \leq x \leq (p-1)/2" /> の <InlineMath math="x^2" /> は法 <InlineMath math="p" /> で相異なる <InlineMath math="(p+1)/2" /> 個の値をとる。<InlineMath math="-1 - y^2" /> も同じく <InlineMath math="(p+1)/2" /> 個である。合わせて <InlineMath math="p+1 > p" /> だから、共通の値がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの補題を使って、無限降下法を実行します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-3 (ラグランジュの四平方定理)">
                <p>すべての正の整数は、4個の整数の平方の和で表せる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 6.3-1 により、素数の場合を示せばよい。<InlineMath math="2 = 1 + 1" /> は表せるので <InlineMath math="p" /> を奇素数とする。Lemma 6.3-2 より、<InlineMath math="\displaystyle mp = \sum x_i^2" /> となる <InlineMath math="0 < m < p" /> がある。最小の <InlineMath math="m" /> をとり、<InlineMath math="m > 1" /> と仮定する。</p>
                <p className="mt-2"><InlineMath math="m" /> が偶数ならば、<InlineMath math="x_i" /> を偶奇が同じ組に分けて、和と差の半分を使うと <InlineMath math="(m/2) p" /> が表せて、最小性に反する。<InlineMath math="m" /> が奇数ならば、<InlineMath math="y_i \equiv x_i \pmod m" />、<InlineMath math="|y_i| < m/2" /> をとると <InlineMath math="\displaystyle \sum y_i^2 = m r" />、<InlineMath math="r < m" /> である。<InlineMath math="r = 0" /> なら <InlineMath math="m^2 \mid mp" /> となり矛盾する。<InlineMath math="x_i, y_i" /> に Lemma 6.3-1 を使うと <InlineMath math="\displaystyle (mp)(mr) = \sum z_i^2" /> で、<InlineMath math="x_i \equiv y_i" /> より <InlineMath math="z_i" /> はすべて <InlineMath math="m" /> で割れる。よって <InlineMath math="\displaystyle rp = \sum (z_i/m)^2" /> となり、最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">降下法の鍵は、<InlineMath math="p" /> の <InlineMath math="m" /> 倍の表示から、より小さい倍数の表示を作れることです。仮定した最小の <InlineMath math="m" /> が <InlineMath math="1" /> より大きいと矛盾するので、<InlineMath math="p" /> 自身が表せます。偶数と奇数で作り方が違うことに注意してください。実際の数の表示を見ておきます。</p>

            <ContentBox type="example" title="Example 6.3-3 (小さい数の表示)">
                <p><InlineMath math="7 = 4 + 1 + 1 + 1" />、<InlineMath math="15 = 9 + 4 + 1 + 1" /> は4個が必要である。<InlineMath math="30 = 25 + 4 + 1" /> は3個で表せる。</p>
            </ContentBox>

            <p className="leading-relaxed">3個では表せない数があることも知られています。<InlineMath math="4^k (8m + 7)" /> の形の数が、ちょうどそれにあたります。</p>

            <ContentBox type="remark" title="ヤコビの公式">
                <p>ヤコビは、<InlineMath math="n" /> を4個の平方の和に表す方法の個数が、<InlineMath math="n" /> の約数のうち <InlineMath math="4" /> の倍数でないものの和の8倍になることを示しました。この公式は、テータ関数という保型形式の理論から自然に導かれます。</p>
            </ContentBox>

            <p className="leading-relaxed">3つの定理を並べると、平方の個数が2個、3個、4個と増えるにつれて、表せる整数の条件がゆるくなる様子が分かります。2個では素因数の条件、3個では法8の条件が残り、4個ですべての整数が表せます。3個の場合の証明は、三元二次形式の理論を必要とするため、ここでは扱いません。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>奇素数が2平方和になるのは、<InlineMath math="p \equiv 1 \pmod 4" /> のときに限る（Theorem 6.3-1）。</li>
                    <li>整数が2平方和になる条件は、<InlineMath math="3 \pmod 4" /> の素因数の指数がすべて偶数であること。</li>
                    <li>すべての正の整数は4個の平方の和になる（Theorem 6.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
