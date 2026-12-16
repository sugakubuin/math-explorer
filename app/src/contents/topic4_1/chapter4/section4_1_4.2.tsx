import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_2_2 } from '../figures/Figures';

export default function HahnBanachSeparation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">拡張定理は、そのままでは抽象的な存在定理です。しかし、延長する前の汎関数をうまく選ぶと、望みの性質をもつ連続線形汎関数が作れます。本節では、点と部分空間、さらに凸集合どうしを汎関数で分離します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">汎関数の豊富さ</h2>
            <p className="leading-relaxed">まず、閉部分空間とその外の点を区別する汎関数を作ります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (点と閉部分空間の分離)">
                <p><InlineMath math="M" /> をノルム空間 <InlineMath math="X" /> の部分空間、<InlineMath math="x_0 \in X" /> とし、<InlineMath math="\displaystyle \delta = \inf_{m \in M} \|x_0 - m\| > 0" /> とする。このとき <InlineMath math="F \in X^*" /> で次を満たすものが存在する。</p>
                <BlockMath math="\|F\| = 1, \quad F|_M = 0, \quad F(x_0) = \delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N = M + \mathbb{K}x_0" /> 上で <InlineMath math="f(m + t x_0) = t\delta" /> と定める。<InlineMath math="\delta > 0" /> より <InlineMath math="x_0 \notin \overline{M}" /> なので well-defined である。<InlineMath math="t \ne 0" /> のとき <InlineMath math="\|m + tx_0\| = |t|\,\|x_0 + m/t\| \ge |t|\delta = |f(m + tx_0)|" /> なので <InlineMath math="\|f\| \le 1" /> である。一方 <InlineMath math="m_k \in M" /> を <InlineMath math="\|x_0 - m_k\| \to \delta" /> にとると <InlineMath math="f(x_0 - m_k) = \delta" /> なので <InlineMath math="\|f\| \ge 1" /> である。Theorem 4.1-2 で <InlineMath math="f" /> を延長すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="M = \{0\}" /> の場合だけでも、重要な結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (ノルムを実現する汎関数)">
                <p><InlineMath math="X" /> をノルム空間、<InlineMath math="x \in X" /> とする。</p>
                <p>(1) <InlineMath math="x \ne 0" /> ならば、<InlineMath math="\|F\| = 1" /> かつ <InlineMath math="F(x) = \|x\|" /> となる <InlineMath math="F \in X^*" /> がある。</p>
                <p>(2) ノルムは汎関数を使って次のように表せる。</p>
                <BlockMath math="\|x\| = \max_{F \in X^*, \, \|F\| \le 1} |F(x)|" />
                <p>(3) すべての <InlineMath math="F \in X^*" /> で <InlineMath math="F(x) = F(y)" /> ならば</p>
                <BlockMath math="x = y" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 4.2-1 で <InlineMath math="M = \{0\}" /> とする。(2) <InlineMath math="|F(x)| \le \|x\|" /> であり、(1) の <InlineMath math="F" /> で等号が成り立つ（<InlineMath math="x = 0" /> では明らかである）。(3) (2) を <InlineMath math="x - y" /> に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ定理は、部分空間が稠密かどうかを調べる方法にもなります。</p>

            <ContentBox type="corollary" title="Corollary 4.2-2 (稠密性の判定)">
                <p>部分空間 <InlineMath math="M \subset X" /> が稠密であるための必要十分条件は、<InlineMath math="M" /> 上で <InlineMath math="0" /> となる <InlineMath math="F \in X^*" /> が <InlineMath math="F = 0" /> に限ることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>稠密ならば、連続な <InlineMath math="F" /> が <InlineMath math="M" /> で <InlineMath math="0" /> なら全体で <InlineMath math="0" /> である。稠密でなければ <InlineMath math="x_0 \notin \overline{M}" /> があり、Theorem 4.2-1 の <InlineMath math="F" /> は <InlineMath math="M" /> 上 <InlineMath math="0" /> で <InlineMath math="F \ne 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法を使うと、積分の条件だけから関数が決まることがわかります。</p>

            <ContentBox type="example" title="Example 4.2-1 (モーメント問題の一意性)">
                <p><InlineMath math="f \in L^2(0,1)" /> がすべての <InlineMath math="n \ge 0" /> で <InlineMath math="\displaystyle \int_0^1 t^n f(t)\,dt = 0" /> を満たすとする。多項式は <InlineMath math="L^2(0,1)" /> で稠密なので、有界汎関数 <InlineMath math="\displaystyle g \mapsto \int_0^1 g f\,dt" /> は稠密な部分空間で <InlineMath math="0" /> となり、全体で <InlineMath math="0" /> である。<InlineMath math="g = \overline{f}" /> とすると <InlineMath math="\|f\|_2 = 0" /> を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸集合の分離</h2>
            <p className="leading-relaxed">分離定理を幾何学的な形にします。原点を含む開凸集合は、その「大きさの目盛り」で記述できます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (ミンコフスキー汎関数)">
                <p><InlineMath math="C" /> をノルム空間 <InlineMath math="X" /> の凸な開集合で <InlineMath math="0 \in C" /> とする。</p>
                <BlockMath math="p_C(x) = \inf\{ t > 0 \mid x/t \in C \}" />
                <p>を <InlineMath math="C" /> の<b>ミンコフスキー汎関数（Minkowski functional）</b>、または<b>ゲージ（gauge）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-2 (球のゲージ)">
                <p><InlineMath math="C = B(0, r)" /> のとき <InlineMath math="x/t \in C" /> は <InlineMath math="t > \|x\|/r" /> と同値なので <InlineMath math="p_C(x) = \|x\|/r" /> である。<InlineMath math="C = \{x \in \mathbb{R}^2 \mid x_1 < 1\}" /> のときは <InlineMath math="p_C(x) = \max(x_1, 0)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ゲージが拡張定理の条件に使えることを確かめます。</p>

            <ContentBox type="lemma" title="Lemma 4.2-1 (ゲージの性質)">
                <p>Definition 4.2-1 の <InlineMath math="p_C" /> は劣線形汎関数であり、定数 <InlineMath math="c" /> に対して</p>
                <BlockMath math="p_C(x) \le c\|x\|" />
                <p>を満たす。また</p>
                <BlockMath math="C = \{x \mid p_C(x) < 1\}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B(0,r) \subset C" /> となる <InlineMath math="r" /> をとると <InlineMath math="p_C(x) \le \|x\|/r" /> である。正の斉次性は定義から従う。<InlineMath math="s > p_C(x)" />、<InlineMath math="t > p_C(y)" /> とすると、凸性と <InlineMath math="0 \in C" /> より <InlineMath math="x/s, y/t \in C" /> であり、</p>
                <BlockMath math="\frac{x + y}{s + t} = \frac{s}{s+t}\cdot\frac{x}{s} + \frac{t}{s+t}\cdot\frac{y}{t} \in C" />
                <p>なので <InlineMath math="p_C(x+y) \le s + t" /> となる。下限をとれば劣加法性（れつかほうせい）を得る。<InlineMath math="x \in C" /> なら、<InlineMath math="C" /> は開なので <InlineMath math="(1+\varepsilon)x \in C" /> となり <InlineMath math="p_C(x) < 1" /> である。逆に <InlineMath math="p_C(x) < 1" /> なら <InlineMath math="x/t \in C" /> となる <InlineMath math="t < 1" /> があり、<InlineMath math="x = t(x/t) + (1-t)0 \in C" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題と拡張定理を合わせると、分離定理が得られます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (凸集合の分離定理)">
                <p><InlineMath math="X" /> を実ノルム空間、<InlineMath math="A, B" /> を空でない互いに交わらない凸集合とする。</p>
                <p>(1) <InlineMath math="A" /> が開ならば、<InlineMath math="F \in X^* \setminus \{0\}" /> と <InlineMath math="\alpha \in \mathbb{R}" /> で</p>
                <BlockMath math="F(a) < \alpha \le F(b) \quad (a \in A, \, b \in B)" />
                <p>となるものがある。</p>
                <p>(2) <InlineMath math="A" /> がコンパクトで <InlineMath math="B" /> が閉ならば、<InlineMath math="F \in X^*" /> と <InlineMath math="\alpha < \beta" /> で、<InlineMath math="F(a) \le \alpha" />、<InlineMath math="F(b) \ge \beta" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a_0 \in A" />、<InlineMath math="b_0 \in B" /> をとり、<InlineMath math="x_0 = b_0 - a_0" />、<InlineMath math="C = A - B + x_0 = \{a - b + x_0\}" /> とする。<InlineMath math="C" /> は <InlineMath math="0" /> を含む開凸集合で、<InlineMath math="A \cap B = \emptyset" /> より <InlineMath math="x_0 \notin C" />、したがって <InlineMath math="p_C(x_0) \ge 1" /> である。<InlineMath math="\mathbb{R}x_0" /> 上の <InlineMath math="f(tx_0) = t" /> は <InlineMath math="f \le p_C" /> を満たすので、Theorem 4.1-1 により <InlineMath math="F \le p_C" /> を満たす <InlineMath math="F" /> に延長できる。Lemma 4.2-1 より <InlineMath math="F" /> は有界である。<InlineMath math="a \in A" />、<InlineMath math="b \in B" /> に対し <InlineMath math="a - b + x_0 \in C" /> なので <InlineMath math="F(a) - F(b) + 1 \le p_C(a - b + x_0) < 1" />、すなわち <InlineMath math="F(a) < F(b)" /> である。<InlineMath math="\displaystyle \alpha = \sup_A F" /> とする。<InlineMath math="F \ne 0" /> と <InlineMath math="A" /> が開であることから、上限は <InlineMath math="A" /> の中では達成されず、<InlineMath math="F(a) < \alpha" /> となる。</p>
                <p>(2) コンパクト集合と交わらない閉集合の距離は正なので、<InlineMath math="r > 0" /> を <InlineMath math="(A + B(0,r)) \cap B = \emptyset" /> にとれる。(1) を開凸集合 <InlineMath math="A + B(0,r)" /> と <InlineMath math="B" /> に適用する。<InlineMath math="F" /> はコンパクト集合 <InlineMath math="A" /> 上で最大値をもち、それは <InlineMath math="\alpha" /> より小さい。この最大値と <InlineMath math="\alpha" /> が求める2数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>凸集合の分離。一般の場合を示した。</>}>
                <Fig4_2_2 />
            </Figure>
            <p className="leading-relaxed">とくに、1点と閉凸集合は分離できます。</p>

            <ContentBox type="example" title="Example 4.2-3 (点と閉凸集合)">
                <p><InlineMath math="B" /> が閉凸集合で <InlineMath math="a \notin B" /> ならば、<InlineMath math="A = \{a\}" /> に (2) を適用して <InlineMath math="\displaystyle F(a) < \inf_B F" /> となる <InlineMath math="F" /> が得られる。したがって閉凸集合は、それを含む閉半空間 <InlineMath math="\{F \ge c\}" /> 全体の共通部分である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="開集合の仮定は外せるか">
                <p>有限次元では、交わらない凸集合は常に（等号を許して）分離できます。無限次元では、内点もコンパクト性もない2つの凸集合が分離できないことがあります。経済学の均衡の存在証明や最適化の双対定理では、この仮定の確認が重要になります。複素ノルム空間では、<InlineMath math="F" /> の代わりに <InlineMath math="\mathrm{Re}\, F" /> について同じ主張が成り立ちます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉部分空間の外の点は、連続線形汎関数で区別できる（Theorem 4.2-1）。</li>
                    <li>ノルムは単位球面上の汎関数の値の最大値として表せる（Corollary 4.2-1）。</li>
                    <li>交わらない凸集合は、開性またはコンパクト性の仮定のもとで超平面により分離できる（Theorem 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
