import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_3_4() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">抽象的に定義したスピン群が、低い次元ではどんな群なのかを調べます。結果はどれも、おなじみの群です。<InlineMath math="2" /> 次元では絶対値が <InlineMath math="1" /> の複素数、<InlineMath math="3" /> 次元では大きさ <InlineMath math="1" /> の四元数、<InlineMath math="4" /> 次元ではその二つの組になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">比べる相手の群</h2>

            <p className="leading-relaxed">まず、比べる相手の群を定義しておきます。複素行列 <InlineMath math="A" /> の共役転置を <InlineMath math="A^{*}" /> と書きます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (特殊ユニタリ群と円周群)">
                <BlockMath math="SU(2) = \{ A \in M_2(\mathbb{C}) \mid A^{*} A = E, \ \det A = 1 \}" />
                <p>を2次の<b>特殊ユニタリ群</b>（special unitary group）という。また</p>
                <BlockMath math="U(1) = \{ z \in \mathbb{C} \mid |z| = 1 \}" />
                <p className="mt-2">を<b>円周群</b>（circle group）という。大きさ <InlineMath math="1" /> の四元数の全体を <InlineMath math="\mathrm{Sp}(1)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (SU(2)の元の形)">
                <p><InlineMath math="A = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \in SU(2)" /> とすると、<InlineMath math="A^{*} = A^{-1}" /> と <InlineMath math="\det A = 1" /> から <InlineMath math="d = \bar{a}" />、<InlineMath math="c = -\bar{b}" /> となる。したがって <InlineMath math="SU(2)" /> の元は、<InlineMath math="|a|^2 + |b|^2 = 1" /> を使って</p>
                <BlockMath math="\begin{pmatrix} a & -\bar{b} \\ b & \bar{a} \end{pmatrix}" />
                <p className="mt-2">と書ける。</p>
            </ContentBox>

            <p className="leading-relaxed">特殊ユニタリ群は、複素ベクトルの長さと体積を保つ線形変換の群です。上の形から、<InlineMath math="a = x_1 + x_2 i" />、<InlineMath math="b = x_3 + x_4 i" /> とおくと、条件は <InlineMath math="x_1^2 + x_2^2 + x_3^2 + x_4^2 = 1" /> になります。つまり <InlineMath math="SU(2)" /> の元は、4次元空間の単位球面の点と一対一に対応します。大きさ <InlineMath math="1" /> の四元数の全体も同じ球面なので、両者が同型になることは自然に予想できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2次元と3次元</h2>

            <p className="leading-relaxed">低い次元では、スピン群の条件がとても簡単になります。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (低次元のスピン群の特徴づけ)">
                <p><InlineMath math="n \leq 4" /> ならば</p>
                <BlockMath math="\mathrm{Spin}(n) = \{ x \in \mathrm{Cl}^0_{n,0} \mid x^{t} x = 1 \}" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺が右辺に含まれることは定義から分かる。<InlineMath math="x \in \mathrm{Cl}^0" /> が <InlineMath math="x^{t} x = 1" /> を満たすとする。<InlineMath math="x^{-1} = x^{t}" /> なので、<InlineMath math="v \in V" /> に対し <InlineMath math="y = x v x^{-1} = x v x^{t}" /> は奇元で、<InlineMath math="y^{t} = y" /> である。</p>
                <p className="mt-2"><InlineMath math="n \leq 4" /> のとき、奇元は <InlineMath math="e_i" /> と、異なる3つの積 <InlineMath math="e_i e_j e_k" /> の線形結合である。転置は後者の符号を変えるので、<InlineMath math="y^{t} = y" /> から <InlineMath math="y \in V" /> となる。よって <InlineMath math="x \in \Gamma" /> で、<InlineMath math="N(x) = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使うと、<InlineMath math="x^t x = 1" /> という1つの式を解くだけで、スピン群が分かります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (2次元と3次元のスピン群)">
                <p>次の群の同型がある。</p>
                <BlockMath math="\begin{aligned} \mathrm{Spin}(2) &\cong U(1), \\ \mathrm{Spin}(3) &\cong \mathrm{Sp}(1) \cong SU(2) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n = 2" />：<InlineMath math="\mathrm{Cl}^0" /> は <InlineMath math="1, e_1 e_2" /> を基底とし、<InlineMath math="(e_1 e_2)^2 = -1" /> だから <InlineMath math="\mathbb{C}" /> に同型である。転置は複素共役に当たるので、<InlineMath math="x^{t} x = |x|^2 = 1" /> から <InlineMath math="U(1)" /> を得る。</p>
                <p className="mt-2"><InlineMath math="n = 3" />：<InlineMath math="i = e_3 e_2" />、<InlineMath math="j = e_1 e_3" />、<InlineMath math="k = e_2 e_1" /> とおくと、<InlineMath math="i^2 = j^2 = -1" />、<InlineMath math="ij = k = -ji" /> となり、<InlineMath math="\mathrm{Cl}^0 \cong \mathbb{H}" /> である。転置は <InlineMath math="i, j, k" /> の符号を変えるので四元数の共役であり、<InlineMath math="x^{t} x = 1" /> は <InlineMath math="|x| = 1" /> を意味する。</p>
                <p className="mt-2">最後に、<InlineMath math="w + x i + y j + z k" /> を、<InlineMath math="a = w + x\sqrt{-1}" />、<InlineMath math="b = -y + z \sqrt{-1}" /> の行列に対応させると、積が保たれて <InlineMath math="\mathrm{Sp}(1) \cong SU(2)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理と二重被覆を組み合わせると、<InlineMath math="SU(2)" /> が <InlineMath math="SO(3)" /> を二重に覆うことが分かります。</p>

            <ContentBox type="example" title="Example 3.4-2 (四元数による空間の回転)">
                <p>単位四元数 <InlineMath math="h = \cos \theta + \sin \theta \, k" /> をとる。<InlineMath math="k = e_2 e_1" /> に対し <InlineMath math="h = \cos \theta - \sin \theta \, e_1 e_2" /> であり、これは第3.3節の <InlineMath math="\gamma(\theta)" /> である。よって <InlineMath math="h" /> が与える回転は、<InlineMath math="e_3" /> を軸とする角 <InlineMath math="2\theta" /> の回転である。<InlineMath math="h" /> と <InlineMath math="-h" /> は同じ回転を与える。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="3" /> 次元の回転を四元数で表す方法は、計算機による図形処理や姿勢制御でも広く使われています。回転行列は9個の成分に6個の条件が付きますが、単位四元数は4個の成分に1個の条件だけで済み、合成も四元数の積で計算できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">4次元</h2>

            <p className="leading-relaxed">4次元では、さらに面白いことが起こります。回転群の被覆が、2つの群の直積に分解するのです。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (4次元のスピン群)">
                <p>次の群の同型がある。</p>
                <BlockMath math="\mathrm{Spin}(4) \cong SU(2) \times SU(2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega = e_1 e_2 e_3 e_4" /> とおくと、<InlineMath math="\omega" /> は偶元と可換で、<InlineMath math="\omega^2 = 1" />、<InlineMath math="\omega^{t} = \omega" /> である。<InlineMath math="\mathrm{Cl}^0_{3,0} \cong \mathbb{H}" /> の元 <InlineMath math="a, b" /> により、<InlineMath math="\mathrm{Cl}^0_{4,0}" /> の元は一意に <InlineMath math="x = a + b \omega" /> と書ける（基底 <InlineMath math="e_I" /> を比べれば分かる）。</p>
                <p className="mt-2"><InlineMath math="x \mapsto (a + b, a - b)" /> は代数同型 <InlineMath math="\mathrm{Cl}^0_{4,0} \cong \mathbb{H} \times \mathbb{H}" /> である。<InlineMath math="x^{t} = \bar{a} + \bar{b} \omega" /> だから、転置は各成分の共役に移る。よって <InlineMath math="x^{t} x = 1" /> は <InlineMath math="|a+b| = |a-b| = 1" /> を意味し、<InlineMath math="\mathrm{Spin}(4) \cong \mathrm{Sp}(1) \times \mathrm{Sp}(1)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="4" /> 次元の回転は、直交する2つの平面の回転を同時に行うものを含みます。2つの <InlineMath math="SU(2)" /> は、その2種類の回転を独立に調整する役割を担っていると考えると、直積になる理由が想像しやすくなります。</p>

            <ContentBox type="remark" title="例外的な同型">
                <p>ここで見た同型は、低い次元だけで起こる特別な現象です。<InlineMath math="5" /> 次元と <InlineMath math="6" /> 次元でも、それぞれ四元数の行列の群や <InlineMath math="SU(4)" /> との同型があります。一方 <InlineMath math="n \geq 7" /> では、スピン群はほかの古典的な行列の群とは一致せず、固有の群になります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、スピン群が自然に作用するベクトル空間、スピノールの空間を構成します。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n \leq 4" /> では、<InlineMath math="\mathrm{Spin}(n)" /> は <InlineMath math="x^t x = 1" /> を満たす偶元の全体である。</li>
                    <li><InlineMath math="\mathrm{Spin}(2) \cong U(1)" />、<InlineMath math="\mathrm{Spin}(3) \cong SU(2)" /> である。</li>
                    <li><InlineMath math="\mathrm{Spin}(4) \cong SU(2) \times SU(2)" /> である。</li>
                    <li>単位四元数は、空間の回転を二重に表す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
