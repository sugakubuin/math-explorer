import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProductMeasure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                直積 <InlineMath math="\sigma" />-加法族の上に、長方形の測度が「縦の測度 × 横の測度」となる測度を構成します。方針は「面積は切り口の長さの積分である」というカヴァリエリの原理です。そのために、まず切り口の測度が可測関数であることを示します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="(Y, \mathcal{B}, \nu)" /> を測度空間とし、<InlineMath math="0 \cdot \infty = 0" /> と約束します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">切り口の測度の可測性</h2>

            <p className="leading-relaxed">
                <InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> の切り口 <InlineMath math="E_x" /> は <InlineMath math="\mathcal{B}" /> に属する（Proposition 5.1-2）ので、その測度 <InlineMath math="\nu(E_x)" /> が定まります。これを <InlineMath math="x" /> の関数とみて積分するには、可測性が必要です。
            </p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (切り口の測度の可測性)">
                <p><InlineMath math="\mu" /> と <InlineMath math="\nu" /> は <InlineMath math="\sigma" />-有限であるとする。<InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> について、関数 <InlineMath math="x \mapsto \nu(E_x)" /> は <InlineMath math="\mathcal{A}" /> 可測であり、関数 <InlineMath math="y \mapsto \mu(E^y)" /> は <InlineMath math="\mathcal{B}" /> 可測である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半を示す（後半は <InlineMath math="X" /> と <InlineMath math="Y" /> の役割を入れ替えればよい）。</p>
                <p>(1) <InlineMath math="\nu" /> が有限測度の場合。<InlineMath math="\mathcal{D}" /> を、<InlineMath math="x \mapsto \nu(E_x)" /> が可測となる <InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> 全体とする。可測長方形については</p>
                <BlockMath math="\nu((A \times B)_x) = \nu(B) \, \mathbf{1}_A(x)" />
                <p>が可測なので、<InlineMath math="\mathcal{D}" /> は可測長方形をすべて含む。可測長方形全体は共通部分で閉じているので <InlineMath math="\pi" /> 系である。<InlineMath math="\mathcal{D}" /> が <InlineMath math="\lambda" /> 系であることを確かめる。まず <InlineMath math="X \times Y \in \mathcal{D}" /> である。<InlineMath math="E \subset F" /> がともに <InlineMath math="\mathcal{D}" /> に属するとき、<InlineMath math="(F \setminus E)_x = F_x \setminus E_x" /> であり、<InlineMath math="\nu" /> が有限なので</p>
                <BlockMath math="\nu((F \setminus E)_x) = \nu(F_x) - \nu(E_x)" />
                <p>は可測関数の差として可測である。<InlineMath math="E_n \in \mathcal{D}" /> が増大列ならば、<InlineMath math="(E_n)_x" /> も増大列なので、測度の連続性（Theorem 1.2-1）より <InlineMath math="\displaystyle \nu((\bigcup_n E_n)_x) = \lim_n \nu((E_n)_x)" /> であり、可測関数の極限として可測である（Theorem 2.2-1）。よって <InlineMath math="\mathcal{D}" /> は <InlineMath math="\lambda" /> 系であり、<InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理（Theorem 1.1-1）より <InlineMath math="\mathcal{D} \supset \mathcal{A} \otimes \mathcal{B}" /> である。</p>
                <p>(2) 一般の場合。<InlineMath math="\nu" /> は <InlineMath math="\sigma" />-有限なので、<InlineMath math="\nu(Y_n) < \infty" /> となる増大列 <InlineMath math="Y_n \uparrow Y" /> がとれる。<InlineMath math="\nu_n(B) = \nu(B \cap Y_n)" /> は有限測度なので、(1) より <InlineMath math="x \mapsto \nu_n(E_x)" /> は可測である。連続性より <InlineMath math="\displaystyle \nu(E_x) = \lim_n \nu_n(E_x)" /> なので、<InlineMath math="x \mapsto \nu(E_x)" /> も可測である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §5.1 の円板で、切り口の測度を具体的に求めます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (円板の切り口の測度)">
                <p>Example 5.1-3 の円板 <InlineMath math="E = \{x^2 + y^2 \le 1\}" /> について、<InlineMath math="\nu = \lambda" />（ルベーグ測度）とすると</p>
                <BlockMath math="\lambda(E_x) = \begin{cases} 2\sqrt{1 - x^2} & (|x| \le 1) \\ 0 & (|x| > 1) \end{cases}" />
                <p>である。この関数は <InlineMath math="[-1, 1]" /> 上で連続、その外で <InlineMath math="0" /> なので、<InlineMath math="\{\lambda(E_x) > a\}" /> は <InlineMath math="a \ge 0" /> のとき開区間、<InlineMath math="a < 0" /> のとき <InlineMath math="\mathbb{R}" /> となり、ボレル可測である。Lemma 5.2-1 の主張と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直積測度の存在と一意性</h2>

            <p className="leading-relaxed">
                Lemma 5.2-1 によって、切り口の測度を積分することができます。これが求める直積測度を与えます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (直積測度の存在と一意性)">
                <p><InlineMath math="(X, \mathcal{A}, \mu)" /> と <InlineMath math="(Y, \mathcal{B}, \nu)" /> を <InlineMath math="\sigma" />-有限な測度空間とする。このとき、<InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> 上の測度 <InlineMath math="\mu \otimes \nu" /> で、すべての <InlineMath math="A \in \mathcal{A}" />、<InlineMath math="B \in \mathcal{B}" /> について</p>
                <BlockMath math="(\mu \otimes \nu)(A \times B) = \mu(A) \, \nu(B)" />
                <p>をみたすものがただ一つ存在する。さらに、すべての <InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> について</p>
                <BlockMath math="(\mu \otimes \nu)(E) = \int_X \nu(E_x) \, d\mu = \int_Y \mu(E^y) \, d\nu" />
                <p>が成り立つ。<InlineMath math="\mu \otimes \nu" /> を <InlineMath math="\mu" /> と <InlineMath math="\nu" /> の<b>直積測度（product measure）</b>といい、<InlineMath math="\mu \times \nu" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.2-1 より、<InlineMath math="E \in \mathcal{A} \otimes \mathcal{B}" /> について</p>
                <BlockMath math="\pi_1(E) = \int_X \nu(E_x) \, d\mu, \quad \pi_2(E) = \int_Y \mu(E^y) \, d\nu" />
                <p>が定まる。<InlineMath math="\pi_1" /> が測度であることを示す。<InlineMath math="\pi_1(\emptyset) = 0" /> は明らかである。<InlineMath math="E_n" /> が互いに素ならば、各 <InlineMath math="x" /> について <InlineMath math="(E_n)_x" /> も互いに素で、<InlineMath math="\displaystyle (\bigcup_n E_n)_x = \bigcup_n (E_n)_x" /> なので</p>
                <BlockMath math="\nu\Bigl(\Bigl(\bigcup_n E_n\Bigr)_x\Bigr) = \sum_n \nu((E_n)_x)" />
                <p>である。項別積分（Corollary 3.3-2）より <InlineMath math="\displaystyle \pi_1(\bigcup_n E_n) = \sum_n \pi_1(E_n)" /> となる。よって <InlineMath math="\pi_1" /> は測度であり、同様に <InlineMath math="\pi_2" /> も測度である。可測長方形については</p>
                <BlockMath math="\pi_1(A \times B) = \int_X \nu(B) \mathbf{1}_A \, d\mu = \mu(A) \nu(B)" />
                <p>であり、<InlineMath math="\pi_2(A \times B) = \mu(A)\nu(B)" /> も同様である。よって <InlineMath math="\pi_1" /> は求める性質をもつ測度である。</p>
                <p>一意性を示す。<InlineMath math="\pi" /> と <InlineMath math="\pi'" /> がともに長方形上で <InlineMath math="\mu(A)\nu(B)" /> に等しいとする。可測長方形全体は <InlineMath math="\mathcal{A} \otimes \mathcal{B}" /> を生成する <InlineMath math="\pi" /> 系である。<InlineMath math="\mu(X_n) < \infty" />、<InlineMath math="\nu(Y_n) < \infty" /> となる増大列 <InlineMath math="X_n \uparrow X" />、<InlineMath math="Y_n \uparrow Y" /> をとると、<InlineMath math="X_n \times Y_n" /> は可測長方形の増大列で <InlineMath math="X \times Y" /> を覆い、その測度は有限である。測度の一意性（Theorem 1.2-2）より <InlineMath math="\pi = \pi'" /> である。特に <InlineMath math="\pi_1 = \pi_2" /> なので、2つの積分の式が等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.2-1 の積分の式は、面積を切り口の長さの積分として計算する方法を正当化します。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (円板の面積)">
                <p><InlineMath math="\mu = \nu = \lambda" /> とし、円板 <InlineMath math="E = \{x^2 + y^2 \le 1\}" /> を考える。<InlineMath math="E" /> は閉集合なのでボレル集合であり、<InlineMath math="\mathcal{B}(\mathbb{R}) \otimes \mathcal{B}(\mathbb{R})" /> に属する（Proposition 5.1-3）。Example 5.2-1 と Theorem 5.2-1 より</p>
                <BlockMath math="(\lambda \otimes \lambda)(E) = \int_{-1}^{1} 2\sqrt{1 - x^2} \, dx" />
                <p>である。被積分関数は連続なので、リーマン積分として計算してよい（Theorem 3.2-1）。<InlineMath math="x = \sin\theta" />（<InlineMath math="-\pi/2 \le \theta \le \pi/2" />）と置換すると</p>
                <BlockMath math="\begin{aligned} \int_{-1}^{1} 2\sqrt{1 - x^2} \, dx &= \int_{-\pi/2}^{\pi/2} 2\cos^2\theta \, d\theta \\ &= \int_{-\pi/2}^{\pi/2} (1 + \cos 2\theta) \, d\theta = \pi \end{aligned}" />
                <p>となり、単位円板の面積 <InlineMath math="\pi" /> が得られる。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.2-3 (<InlineMath math="\sigma" />-有限性が必要な例)</span>}>
                <p><InlineMath math="X = Y = [0, 1]" /> とし、<InlineMath math="\mu" /> をボレル集合族上のルベーグ測度、<InlineMath math="\nu" /> をボレル集合族上の数え上げ測度とする。<InlineMath math="[0, 1]" /> は非可算集合なので、<InlineMath math="\nu" /> は <InlineMath math="\sigma" />-有限でない。対角集合 <InlineMath math="D = \{(x, x) \mid x \in [0, 1]\}" /> は閉集合なので、直積 <InlineMath math="\sigma" />-加法族に属する（Example 5.1-4）。切り口はどれも1点集合で</p>
                <BlockMath math="D_x = \{x\}, \quad D^y = \{y\}" />
                <p>である。よって <InlineMath math="\nu(D_x) = 1" />、<InlineMath math="\mu(D^y) = 0" /> であり</p>
                <BlockMath math="\begin{aligned} \int_X \nu(D_x) \, d\mu &= \int_0^1 1 \, dx = 1 \\ \int_Y \mu(D^y) \, d\nu &= \int_Y 0 \, d\nu = 0 \end{aligned}" />
                <p>となって、2つの積分は一致しない。<InlineMath math="\sigma" />-有限性の仮定を外すと、Theorem 5.2-1 の式は成り立たない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                直積測度は、確率論では独立性の数学的な表現になっています。
            </p>

            <ContentBox type="remark" title="確率論での独立性">
                <p>確率空間 <InlineMath math="(\Omega, \mathcal{F}, P)" /> 上の確率変数 <InlineMath math="Z_1, Z_2" /> が<b>独立</b>であるとは、すべてのボレル集合 <InlineMath math="A, B" /> について <InlineMath math="P(Z_1 \in A, \ Z_2 \in B) = P(Z_1 \in A) \, P(Z_2 \in B)" /> が成り立つことです。これは、同時分布 <InlineMath math="P_{(Z_1, Z_2)}" />（写像 <InlineMath math="(Z_1, Z_2)" /> による像測度、Definition 2.1-3）が長方形上で <InlineMath math="P_{Z_1} \otimes P_{Z_2}" /> と一致することを意味し、Theorem 5.2-1 の一意性から <InlineMath math="P_{(Z_1, Z_2)} = P_{Z_1} \otimes P_{Z_2}" /> と同値です。逆に、確率測度 <InlineMath math="P_1, P_2" /> の直積空間上の座標関数は、分布がそれぞれ <InlineMath math="P_1, P_2" /> の独立な確率変数になります。こうして、独立な確率変数の存在が直積測度によって保証されます（確率論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「直積測度」を学びました。大切な点を次に整理します。続く §5.3 では「トネリの定理」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\sigma" />-有限な測度空間では、直積可測集合の切り口の測度 <InlineMath math="\nu(E_x)" /> は <InlineMath math="x" /> の可測関数である。証明には <InlineMath math="\pi" />-<InlineMath math="\lambda" /> 定理を使う。</li>
                    <li>長方形上で <InlineMath math="\mu(A)\nu(B)" /> となる直積測度 <InlineMath math="\mu \otimes \nu" /> がただ一つ存在し、<InlineMath math="(\mu \otimes \nu)(E) = \int \nu(E_x) \, d\mu = \int \mu(E^y) \, d\nu" /> が成り立つ。</li>
                    <li><InlineMath math="\sigma" />-有限性がないと、2通りの切り口の積分は一致しないことがある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
