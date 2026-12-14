import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_3_6() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第2.1節で、クリフォード代数の動機として、2階の作用素の平方根を求める問題に触れました。この節では、その問題に実際に答えます。反可換な行列を係数にした1階の微分作用素を作ると、その2乗がラプラス作用素になるのです。</p>

            <p className="leading-relaxed">微分積分学の道具を使わずに済むように、ここでは成分が多項式の場合を扱います。多項式の偏微分は、単項式の指数を使って代数的に定義できます。<InlineMath math="\partial_i x_i^{k} = k x_i^{k-1}" /> とし、他の変数は定数とみなして線形に延長します。偏微分どうしは可換です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディラック作用素</h2>

            <p className="leading-relaxed"><InlineMath math="S" /> を第3.5節のスピノール空間とし、<InlineMath math="\mathbb{C}[x_1, \ldots, x_n]" /> を複素係数の多項式環とします。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (ディラック作用素)">
                <p><InlineMath math="\Psi = S \otimes \mathbb{C}[x_1, \ldots, x_n]" /> の元を、多項式成分の<b>スピノール場</b>（spinor field）という。</p>
                <BlockMath math="D = \sum_{i=1}^{n} c(e_i) \, \partial_i" />
                <p className="mt-2">で定まる線形写像 <InlineMath math="D : \Psi \to \Psi" /> を<b>ディラック作用素</b>（Dirac operator）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (2次元のディラック作用素)">
                <p><InlineMath math="n = 2" /> では、第3.5節の行列を使うと</p>
                <BlockMath math="D = \begin{pmatrix} 0 & \partial_1 + i \partial_2 \\ \partial_1 - i \partial_2 & 0 \end{pmatrix}" />
                <p className="mt-2">となる。成分 <InlineMath math="\psi = {}^t(0, f)" /> について <InlineMath math="D \psi = 0" /> は <InlineMath math="(\partial_1 + i \partial_2) f = 0" /> を意味し、これはコーシー・リーマンの方程式である。多項式 <InlineMath math="f = (x_1 + i x_2)^k" /> はその解になる。</p>
            </ContentBox>

            <p className="leading-relaxed">ディラック作用素の基本的な性質は、次の平方の公式です。</p>

            <ContentBox type="theorem" title="Theorem 3.6-1 (ディラック作用素の2乗)">
                <p>次が成り立つ。</p>
                <BlockMath math="D^2 = \sum_{i=1}^{n} \partial_i^2 =: \Delta" />
                <p className="mt-2">右辺は <InlineMath math="S" /> の成分ごとに作用するラプラス作用素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle D^2 = \sum_{i,j} c(e_i) c(e_j) \partial_i \partial_j" /> である。<InlineMath math="i = j" /> の項は <InlineMath math="c(e_i)^2 = 1" /> だから <InlineMath math="\partial_i^2" /> になる。<InlineMath math="i \neq j" /> の項は、<InlineMath math="\partial_i \partial_j = \partial_j \partial_i" /> を使って組にまとめると</p>
                <BlockMath math="(c(e_i) c(e_j) + c(e_j) c(e_i)) \, \partial_i \partial_j = 0" />
                <p className="mt-2">となって消える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平方根がとれたことの意味は、次の帰結を考えると分かります。<InlineMath math="D \psi = 0" /> を満たすスピノール場の各成分は、自動的に <InlineMath math="\Delta \psi = 0" /> を満たします。2次元の例で、正則な多項式の実部と虚部が調和になるのは、この事実の特別な場合です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">回転との両立</h2>

            <p className="leading-relaxed">ディラック作用素のもう一つの重要な性質は、回転と両立することです。<InlineMath math="g \in \mathrm{Spin}(n)" /> と、対応する回転 <InlineMath math="R = \rho_g" /> に対し、スピノール場の変換を</p>

            <BlockMath math="(g \cdot \psi)(x) = c(g) \, \psi(R^{-1} x)" />

            <p className="leading-relaxed">で定めます。変数の回転と、値のスピノール表現を同時に行う変換です。</p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (スピン群との両立)">
                <p>すべての <InlineMath math="g \in \mathrm{Spin}(n)" /> と <InlineMath math="\psi \in \Psi" /> について、次が成り立つ。</p>
                <BlockMath math="D(g \cdot \psi) = g \cdot (D \psi)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R = (R_{ij})" /> を回転の行列とする。<InlineMath math="R" /> は直交行列なので、多項式の合成の微分から</p>
                <BlockMath math="\partial_i (\psi \circ R^{-1}) = \sum_{j} R_{ij} (\partial_j \psi) \circ R^{-1}" />
                <p className="mt-2">である。また <InlineMath math="c(g)^{-1} c(e_i) c(g) = c(g^{-1} e_i g)" /> で、<InlineMath math="\displaystyle g^{-1} e_i g = R^{-1} e_i = \sum_k R_{ik} e_k" /> である。これらを <InlineMath math="D(g \cdot \psi)" /> に代入すると、<InlineMath math="\displaystyle \sum_i R_{ik} R_{ij} = \delta_{kj}" /> により</p>
                <BlockMath math="D(g \cdot \psi) = c(g) \sum_{k} c(e_k) (\partial_k \psi) \circ R^{-1}" />
                <p className="mt-2">となる。右辺は <InlineMath math="g \cdot (D \psi)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、なぜスピノールでなければならないかを説明しています。<InlineMath math="c(g)" /> の共役がベクトルの回転になるという、<InlineMath math="\mathrm{Spin}" /> の定義の性質がそのまま使われています。回転群の元だけでは、値の側の変換が決まりません。</p>

            <ContentBox type="remark" title="スピン多様体と指数定理">
                <p>曲がった空間の上でディラック作用素を定義するには、各点の接空間にスピノール空間を張り付ける必要があります。これができる多様体をスピン多様体といい、できるかどうかは多様体の位相で決まります。その上のディラック作用素の解の次元の差は、多様体の位相的な量で表されます。これがアティヤ＝シンガーの指数定理の代表的な例です。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、クリフォード代数からスピン群とスピノールまでの道筋がたどれました。次の章では、別の方向の代数的な構造として、ホップ代数を調べます。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディラック作用素は <InlineMath math="\displaystyle D = \sum c(e_i) \partial_i" /> であり、<InlineMath math="D^2 = \Delta" /> を満たす。</li>
                    <li>2次元では、<InlineMath math="D \psi = 0" /> はコーシー・リーマンの方程式を含む。</li>
                    <li><InlineMath math="D" /> はスピン群の作用と可換である。</li>
                    <li>多様体上への一般化は、指数定理につながる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
