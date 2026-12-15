import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4179 } from '../figures/Figures';

export default function PerronFrobenius() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限状態の連鎖では、定常分布は行列の固有値1の左固有ベクトルでした。では、固有値1の固有ベクトルは、なぜ成分がすべて非負にとれるのでしょうか。また、ほかの固有値はどこにあるのでしょうか。一般の行列には、このような性質はありません。</p>

            <p className="leading-relaxed">鍵は、成分が非負であることです。この条件だけから、絶対値最大の固有値が正の実数で、その固有ベクトルの成分が正にとれることが従います。これがペロンとフロベニウスの定理で、確率論だけでなく、経済学の産業連関分析や生態学の個体数の模型でも使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">既約行列と原始行列</h2>

            <p className="leading-relaxed">非負行列についても、到達可能性の考えが使えます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (既約行列と原始行列)">
                <p><InlineMath math="N \geq 2" /> とし、<InlineMath math="A" /> を成分が非負の <InlineMath math="N" /> 次正方行列とする。どの <InlineMath math="i, j" /> にも <InlineMath math="(A^n)_{ij} > 0" /> となる <InlineMath math="n" /> があるとき、<InlineMath math="A" /> は<b>既約</b>（irreducible）であるという。ある <InlineMath math="m" /> で <InlineMath math="A^m" /> のすべての成分が正になるとき、<b>原始的</b>（primitive）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (2つの違い)">
                <BlockMath math="\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}" />
                <p>は既約だが、冪はこの行列と単位行列を繰り返すので原始的でない。全成分が正の行列は原始的である。</p>
            </ContentBox>

            <p className="leading-relaxed">原始的なら既約ですが、逆は成り立ちません。違いは周期の有無にあたります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペロン・フロベニウスの定理</h2>

            <p className="leading-relaxed">以下では、ベクトルの不等式は成分ごとに考えます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (ペロン・フロベニウスの定理)">
                <p><InlineMath math="A" /> を既約な非負行列とする。</p>
                <p className="mt-2">(1) スペクトル半径 <InlineMath math="r" />（固有値の絶対値の最大値）は固有値で、成分がすべて正の固有ベクトル <InlineMath math="x" /> をもつ。</p>
                <p className="mt-2">(2) 固有値 <InlineMath math="r" /> の代数的重複度は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(3) 非負の固有ベクトルは <InlineMath math="x" /> の定数倍に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>確率ベクトルの全体を <InlineMath math="\Delta" /> とし、<InlineMath math="Ax \geq t x" /> となる <InlineMath math="x \in \Delta" /> がある <InlineMath math="t" /> の最大値を <InlineMath math="r" /> とする。条件を満たす組の全体は有界閉集合なので、最大値がある。<InlineMath math="B = (I + A)^{N-1}" /> は既約性より全成分が正である。<InlineMath math="Ax \neq rx" /> ならば、<InlineMath math="y = Bx" /> は <InlineMath math="Ay - ry = B(Ax - rx) > 0" /> を満たし、<InlineMath math="r" /> をさらに大きくできて矛盾する。よって <InlineMath math="Ax = rx" /> で、<InlineMath math="(1+r)^{N-1} x = Bx > 0" /> より <InlineMath math="x > 0" /> である。</p>
                <p className="mt-2"><InlineMath math="Az = \lambda z" /> なら <InlineMath math="A |z| \geq |\lambda| \, |z|" /> だから <InlineMath math="|\lambda| \leq r" /> である。</p>
                <p className="mt-2">実ベクトル <InlineMath math="w" /> が <InlineMath math="Aw = rw" /> を満たすとする。必要なら符号を変え、<InlineMath math="u = x - tw" /> が非負で成分に <InlineMath math="0" /> をもつように <InlineMath math="t" /> を選ぶ。<InlineMath math="u \neq 0" /> なら <InlineMath math="Bu > 0" /> となり矛盾するので <InlineMath math="u = 0" /> である。複素ベクトルは実部と虚部に分ける。</p>
                <p className="mt-2">転置行列にも同じ結果を使い、<InlineMath math="y^{T} A = r y^{T}" />、<InlineMath math="y > 0" /> をとる。<InlineMath math="(A - rI)w = x" /> なら <InlineMath math="y^{T} x = 0" /> となり矛盾するので、代数的重複度も <InlineMath math="1" /> である。非負の固有ベクトル <InlineMath math="w" /> の固有値 <InlineMath math="\lambda" /> は、<InlineMath math="\lambda y^{T} w = r y^{T} w" /> と <InlineMath math="y^{T} w > 0" /> より <InlineMath math="r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">小さな行列で、定理の内容を確かめます。</p>

            <ContentBox type="example" title="Example 3.2-2 (2次行列の固有ベクトル)">
                <BlockMath math="\begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}" />
                <p>の固有値は <InlineMath math="2" /> と <InlineMath math="-1" /> である。<InlineMath math="r = 2" /> の固有ベクトル <InlineMath math="(2,1)" /> は正で、<InlineMath math="-1" /> の固有ベクトル <InlineMath math="(1,-1)" /> は符号が混じる。</p>
            </ContentBox>

            <p className="leading-relaxed">既約なだけでは、絶対値が <InlineMath math="r" /> の固有値がほかにもあり得ます。原始的なら、それは起こりません。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (原始行列の固有値)">
                <p><InlineMath math="A" /> が原始的ならば、<InlineMath math="r" /> 以外の固有値 <InlineMath math="\lambda" /> は <InlineMath math="|\lambda| < r" /> を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Az = \lambda z" />、<InlineMath math="|\lambda| = r" />、<InlineMath math="z \neq 0" /> とする。<InlineMath math="A|z| \geq r|z|" /> である。左固有ベクトル <InlineMath math="y > 0" /> を掛けると <InlineMath math="y^{T}(A|z| - r|z|) = 0" /> だから <InlineMath math="A|z| = r|z|" /> で、<InlineMath math="|z| > 0" /> である。<InlineMath math="A^m > 0" /> とすると <InlineMath math="|(A^m z)_i| = r^m |z_i| = (A^m |z|)_i" /> となる。三角不等式の等号から、<InlineMath math="z" /> の成分の偏角はすべて等しい。よって <InlineMath math="z" /> は <InlineMath math="|z|" /> の定数倍で、<InlineMath math="\lambda = r" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マルコフ連鎖への応用</h2>

            <p className="leading-relaxed">確率行列では、この条件は連鎖の言葉で言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (原始性と非周期性)">
                <p>有限状態（2個以上）の確率行列 <InlineMath math="P" /> が原始的であることと、連鎖が既約で非周期的であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>既約で非周期的なら、Lemma 2.4-2 より、各組 <InlineMath math="(x,y)" /> は大きいすべての <InlineMath math="n" /> で <InlineMath math="p^{(n)}(x,y) > 0" /> である。組は有限個なので、共通の <InlineMath math="m" /> がとれる。</p>
                <p className="mt-2">逆に <InlineMath math="P^m > 0" /> とする。<InlineMath math="P" /> の各行は <InlineMath math="0" /> でないから <InlineMath math="P^{m+1} > 0" /> でもある。よって既約で、<InlineMath math="m" /> と <InlineMath math="m+1" /> がともに <InlineMath math="D_x" /> に属するので非周期的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">原始性の判定は、冪を少し計算すれば分かります。</p>

            <ContentBox type="example" title="Example 3.2-3 (ループのある3状態)">
                <p><InlineMath math="1 \to 2 \to 3 \to 1" /> の巡回に、<InlineMath math="1" /> に留まる移動を加えると、長さ <InlineMath math="3" /> と <InlineMath math="4" /> の戻り道があり非周期的である。よって <InlineMath math="P" /> は原始的である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<>確率行列の固有値。巡回するだけの3状態では単位円周上に3個並び、原始的な行列では1以外が円の内側にある。</>}>
                <Fig4179 />
            </Figure>

            <p className="leading-relaxed">これで、分布の収束が行列の計算だけで証明できます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (原始的な確率行列の冪の収束)">
                <p><InlineMath math="P" /> を原始的な確率行列、<InlineMath math="\pi" /> を定常分布、<InlineMath math="\mathbf{1}" /> を成分がすべて <InlineMath math="1" /> の縦ベクトルとする。次が成り立ち、収束の速さは幾何級数的である。</p>
                <BlockMath math="\lim_{n \to \infty} P^n = \mathbf{1} \pi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q = P - \mathbf{1} \pi" /> とおく。<InlineMath math="\pi P = \pi" />、<InlineMath math="P \mathbf{1} = \mathbf{1}" />、<InlineMath math="\pi \mathbf{1} = 1" /> より、<InlineMath math="n \geq 1" /> で <InlineMath math="Q^n = P^n - \mathbf{1} \pi" /> である。<InlineMath math="Qz = \lambda z" />、<InlineMath math="\lambda \neq 0" /> とする。<InlineMath math="\pi Q = 0" /> より <InlineMath math="\pi z = 0" /> だから <InlineMath math="Pz = \lambda z" /> である。<InlineMath math="\lambda = 1" /> なら <InlineMath math="z" /> は定数ベクトルで、<InlineMath math="\pi z = 0" /> より <InlineMath math="z = 0" /> となる。よって Theorem 3.2-2 から <InlineMath math="|\lambda| < 1" /> である。ジョルダン標準形（2-1 線形代数学II の Theorem 7.2-1）より、<InlineMath math="Q^n" /> の成分は幾何級数的に <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">収束の速さを、天気のモデルで見ます。</p>

            <ContentBox type="example" title="Example 3.2-4 (天気の行列の極限)">
                <p>天気のモデルでは <InlineMath math="Q = P - \mathbf{1} \pi" /> の固有値は <InlineMath math="0.4" /> と <InlineMath math="0" /> である。誤差は1回ごとに <InlineMath math="0.4" /> 倍になり、<InlineMath math="10" /> 回後には約 <InlineMath math="10^{-4}" /> 倍になる。</p>
            </ContentBox>

            <p className="leading-relaxed">固有値の情報だけで、収束の有無と速さが分かりました。状態が無限の場合には行列の固有値を使えないので、次の2つの節で、確率論的な方法をとります。</p>

            <ContentBox type="remark" title="ペロンとフロベニウス">
                <p>ペロンは1907年に成分がすべて正の行列について、フロベニウスは1912年に既約な非負行列について、この定理を示しました。当時はまだマルコフ連鎖との関係は意識されていませんでしたが、現在では確率過程の基本的な道具になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">行列の定理は、有限状態の連鎖に対して、定常分布の存在、一意性、収束の速さをまとめて与えます。一方で、無限状態には適用できず、周期のある場合の振る舞いは固有値の偏角として現れます。次の節からは、状態が無限でも使える確率論の方法に移ります。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>既約な非負行列のスペクトル半径は単純な固有値で、正の固有ベクトルをもつ。</li>
                    <li>原始的なら、ほかの固有値の絶対値はスペクトル半径より小さい。</li>
                    <li>原始的な確率行列の冪は、各行が定常分布の行列に収束する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
