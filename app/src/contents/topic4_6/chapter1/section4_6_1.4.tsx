import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_2 } from '../figures/Figures';

export default function ExamplesOfManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">定義を具体的な空間で確かめます。球面、トーラス、射影空間、行列の群は、以後の章で何度も登場する基本例です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">例を確かめるときの手順は共通しています。まず位相の条件を確認し、次に全体を覆うチャートを作り、最後に座標の読み替えが滑らかであることを調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">球面とトーラス</h2>

            <ContentBox type="example" title="Example 1.4-1 (球面)">
                <p><InlineMath math="S^n = \{x \in \mathbb{R}^{n+1} \mid |x| = 1\}" /> を考える。北極と南極を除いた集合の上の立体射影を</p>
                <BlockMath math="\begin{aligned} u &= \frac{(x_1, \ldots, x_n)}{1 - x_{n+1}}, \\ v &= \frac{(x_1, \ldots, x_n)}{1 + x_{n+1}} \end{aligned}" />
                <p>とする。逆写像は <InlineMath math="x = (2u, |u|^2 - 1)/(|u|^2+1)" /> で連続である。座標変換は <InlineMath math="v = u/|u|^2" />（<InlineMath math="u \ne 0" />）で滑らかなので、<InlineMath math="S^n" /> は <InlineMath math="n" /> 次元の滑らかな多様体である。</p>
            </ContentBox>
            <p className="leading-relaxed">直積をとれば、さらに多くの例が得られます。滑らかな多様体 <InlineMath math="M" />、<InlineMath math="N" /> のチャートの直積 <InlineMath math="\varphi \times \psi" /> はアトラスをなし、<InlineMath math="M \times N" /> は滑らかな多様体になります。</p>

            <ContentBox type="example" title="Example 1.4-2 (トーラス)">
                <p><InlineMath math="T^n = S^1 \times \cdots \times S^1" />（<InlineMath math="n" /> 個）を <InlineMath math="n" /> 次元<b>トーラス（torus）</b>という。角 <InlineMath math="\theta_i" /> を長さ <InlineMath math="2\pi" /> 未満の区間で選んだものが局所座標で、座標変換は各成分に <InlineMath math="2\pi" /> の整数倍を加えるだけである。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>2 次元トーラスの局所座標。</>}>
                <Fig1_4_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">球面とトーラスは、どちらも2次元の場合には曲面として図に描けます。しかし全体の形は異なります。トーラスには穴があり、球面の上の閉じた曲線は、すべて1点に縮められます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実射影空間</h2>
            <p className="leading-relaxed">直線の全体のように、点そのものが図形である空間も多様体になります。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (実射影空間)">
                <p><InlineMath math="\mathbb{R}^{n+1}" /> の原点を通る直線の全体を <InlineMath math="n" /> 次元<b>実射影空間（real projective space）</b>といい、<InlineMath math="\mathbb{R}P^n" /> と書く。<InlineMath math="x \ne 0" /> が張る直線を <InlineMath math="[x_0 : \cdots : x_n]" /> と表し、同次座標という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 (射影直線)">
                <p><InlineMath math="\mathbb{R}P^1" /> の点は <InlineMath math="[x_0 : x_1]" /> で、<InlineMath math="[2 : 4] = [1 : 2]" /> である。<InlineMath math="x_0 \ne 0" /> の直線は傾き <InlineMath math="t = x_1/x_0" /> で、<InlineMath math="x_1 \ne 0" /> の直線は <InlineMath math="s = x_0/x_1" /> で表される。重なりでは <InlineMath math="s = 1/t" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の次元でも、同次座標の1つを <InlineMath math="1" /> に正規化すれば座標になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (射影空間の多様体構造)">
                <p><InlineMath math="\mathbb{R}P^n" /> は <InlineMath math="n" /> 次元の滑らかなコンパクト多様体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U_i = \{x_i \ne 0\}" /> とし、<InlineMath math="\varphi_i" /> を、<InlineMath math="x_j/x_i" />（<InlineMath math="j \ne i" />）を並べる写像とする。<InlineMath math="\varphi_i : U_i \to \mathbb{R}^n" /> は全単射で、座標変換の成分は <InlineMath math="x_k/x_j = (x_k/x_i)/(x_j/x_i)" /> という有理式なので滑らかである。定義域は分母が <InlineMath math="0" /> でない開集合である。<InlineMath math="n+1" /> 個の <InlineMath math="U_i" /> が全体を覆う。2点 <InlineMath math="p \ne q" /> を通る直線の単位ベクトル <InlineMath math="a, b" /> に対し、<InlineMath math="\displaystyle \sum a_ic_i" /> と <InlineMath math="\displaystyle \sum b_ic_i" /> がともに <InlineMath math="0" /> でない <InlineMath math="c" /> をとれる。直交変換で <InlineMath math="c" /> を座標軸に移せば、<InlineMath math="p, q" /> は同じチャートに入る。直交変換は同次座標の1次式なので、移した後のチャートも元のアトラスと整合的である。よって Lemma 1.3-1 が使える。コンパクト性は、<InlineMath math="S^n \to \mathbb{R}P^n" />、<InlineMath math="x \mapsto [x]" /> が連続な全射であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">射影空間は、ユークリッド空間の部分集合として与えられていない例です。多様体を外の空間に依存せず定義しておくことの利点が、ここに現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リー群</h2>
            <p className="leading-relaxed">滑らかな多様体の構造と群の構造が両立する対象は、対称性を記述する基本的な道具です。ここで、多様体の間の写像が滑らかとは、チャートで表した写像が <InlineMath math="C^\infty" /> 級であることをいいます。詳しくは §2.1 で扱います。</p>

            <ContentBox type="definition" title="Definition 1.4-2 (リー群)">
                <p>群であり滑らかな多様体でもある <InlineMath math="G" /> で、積 <InlineMath math="G \times G \to G" /> と逆元をとる写像 <InlineMath math="G \to G" /> が滑らかなものを<b>リー群（Lie group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (一般線形群)">
                <p><b>一般線形群</b> <InlineMath math="GL(n,\mathbb{R})" />（<InlineMath math="GL_n(\mathbb{R})" /> とも書く）は、<InlineMath math="\det A \ne 0" /> となる <InlineMath math="n" /> 次実行列の全体である。<InlineMath math="\det" /> は連続なので、<InlineMath math="\mathbb{R}^{n^2}" /> の開集合で <InlineMath math="n^2" /> 次元の多様体である。積の成分は多項式、逆行列の成分は余因子を <InlineMath math="\det A" /> で割った有理式なので、リー群である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathbb{R}^n" />（和について）、<InlineMath math="S^1" />（複素数の積について）、<InlineMath math="T^n" /> もリー群です。直交群 <InlineMath math="O(n)" /> が多様体になることは、§3.4 の正則値定理で示します。</p>

            <ContentBox type="remark" title="射影幾何と配置空間">
                <p><InlineMath math="\mathbb{R}P^2" /> は、平行線が無限遠で交わる射影幾何の舞台です。ロボットの腕の姿勢の全体はトーラスに、剛体の向きの全体は回転群になります。力学で現れる「取りうる状態の空間」の多くは多様体です。</p>
            </ContentBox>
            <p className="leading-relaxed">これらの例は、以後の定理を試すための手持ちの材料になります。次節では、局所的な構成を全体に貼り合わせる道具を用意します。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>球面は2枚の立体射影、トーラスは円周の直積として多様体になる（Example 1.4-1、Example 1.4-2）。</li>
                    <li>実射影空間は、同次座標の比を座標とするコンパクト多様体である（Proposition 1.4-1）。</li>
                    <li>群演算が滑らかな多様体がリー群で、一般線形群が基本例である（Definition 1.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
