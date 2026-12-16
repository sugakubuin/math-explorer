import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function SimpleFunctionIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章ではルベーグ積分を定義します。定義は3段階で進みます。まず非負値単関数の積分を「値 × 測度」の和で定め（この節）、次に非負値可測関数の積分を単関数の積分の上限で定め（§3.2）、最後に一般の可測関数を正部分と負部分に分けて積分します（§3.5）。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単関数の積分の定義</h2>

            <p className="leading-relaxed">
                単関数 <InlineMath math="s" /> が値 <InlineMath math="a_i" /> をとる集合 <InlineMath math="A_i" /> の「面積」は、高さ <InlineMath math="a_i" /> と底辺の大きさ <InlineMath math="\mu(A_i)" /> の積です。測度は <InlineMath math="\infty" /> になりうるので、積の約束を1つ決めておきます。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (非負値単関数の積分)">
                <p><InlineMath math="s" /> を非負値単関数とし、その標準形を <InlineMath math="\displaystyle s = \sum_{i=1}^m a_i \mathbf{1}_{A_i}" />（<InlineMath math="a_i \ge 0" /> は相異なり、<InlineMath math="A_i = \{s = a_i\}" />）とする。</p>
                <BlockMath math="\int_X s \, d\mu = \sum_{i=1}^m a_i \mu(A_i) \in [0, \infty]" />
                <p>を <InlineMath math="s" /> の <InlineMath math="\mu" /> に関する<b>積分（integral）</b>という。ここで <InlineMath math="0 \cdot \infty = 0" /> と約束する。<InlineMath math="\int s \, d\mu" />、<InlineMath math="\int s" /> とも書く。可測集合 <InlineMath math="E" /> 上の積分を</p>
                <BlockMath math="\int_E s \, d\mu = \int_X s \mathbf{1}_E \, d\mu" />
                <p>で定める（<InlineMath math="s \mathbf{1}_E" /> も非負値単関数である）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (積分の計算)">
                <p>(1) ルベーグ測度について、<InlineMath math="s = 3 \cdot \mathbf{1}_{[0, 1)} + 5 \cdot \mathbf{1}_{[1, 2)} + 2 \cdot \mathbf{1}_{[2, 3)}" /> は（値 <InlineMath math="0" /> の部分を除いて）標準形であり、</p>
                <BlockMath math="\int s \, d\lambda = 3 \cdot 1 + 5 \cdot 1 + 2 \cdot 1 = 10" />
                <p>である。値 <InlineMath math="0" /> をとる集合 <InlineMath math="\mathbb{R} \setminus [0, 3)" /> の測度は <InlineMath math="\infty" /> だが、約束 <InlineMath math="0 \cdot \infty = 0" /> によりこの項は <InlineMath math="0" /> である。</p>
                <p>(2) <InlineMath math="s = \mathbf{1}_{\mathbb{Q}}" /> の標準形は <InlineMath math="1 \cdot \mathbf{1}_{\mathbb{Q}} + 0 \cdot \mathbf{1}_{\mathbb{R} \setminus \mathbb{Q}}" /> なので</p>
                <BlockMath math="\int \mathbf{1}_{\mathbb{Q}} \, d\lambda = 1 \cdot \lambda(\mathbb{Q}) + 0 \cdot \infty = 0" />
                <p>である。</p>
            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>単関数の積分。<InlineMath math="s=3\mathbf{1}_{[0,1)}+5\mathbf{1}_{[1,2)}+2\mathbf{1}_{[2,3)}" /> の積分は、長方形の面積の和 <InlineMath math="3+5+2=10" /> である。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">
                実際の計算では、Example 2.3-1 のように重なりのある表示がよく現れます。積分は標準形で定義しましたが、どんな表示で計算しても同じ値になります。
            </p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (表示によらないこと)">
                <p>非負値単関数 <InlineMath math="s" /> が、<InlineMath math="b_j \ge 0" /> と可測集合 <InlineMath math="B_j" />（互いに素とは限らない）によって <InlineMath math="\displaystyle s = \sum_{j=1}^l b_j \mathbf{1}_{B_j}" /> と表されるならば、</p>
                <BlockMath math="\int s \, d\mu = \sum_{j=1}^l b_j \mu(B_j)" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon = (\varepsilon_1, \dots, \varepsilon_l) \in \{0, 1\}^l" /> について、<InlineMath math="B^1 = B" />、<InlineMath math="B^0 = B^c" /> として</p>
                <BlockMath math="C_\varepsilon = B_1^{\varepsilon_1} \cap \dots \cap B_l^{\varepsilon_l}" />
                <p>とおく。<InlineMath math="C_\varepsilon" /> は互いに素な可測集合で、<InlineMath math="X" /> を有限個に分割する。<InlineMath math="C_\varepsilon" /> の上で <InlineMath math="s" /> は定数 <InlineMath math="\displaystyle c_\varepsilon = \sum_j \varepsilon_j b_j" /> である。また <InlineMath math="B_j" /> は <InlineMath math="\varepsilon_j = 1" /> となる <InlineMath math="C_\varepsilon" /> の和なので、有限加法性より <InlineMath math="\displaystyle \mu(B_j) = \sum_{\varepsilon_j = 1} \mu(C_\varepsilon)" /> である。よって、<InlineMath math="[0, \infty]" /> の元の有限和の順序を入れ替えて</p>
                <BlockMath math="\begin{aligned} \sum_{j=1}^l b_j \mu(B_j) &= \sum_{j=1}^l \sum_{\varepsilon_j = 1} b_j \mu(C_\varepsilon) \\ &= \sum_{\varepsilon} c_\varepsilon \mu(C_\varepsilon) \end{aligned}" />
                <p>である。一方、標準形の <InlineMath math="A_i = \{s = a_i\}" /> は <InlineMath math="c_\varepsilon = a_i" /> となる <InlineMath math="C_\varepsilon" /> の和なので、<InlineMath math="\displaystyle \sum_i a_i \mu(A_i) = \sum_\varepsilon c_\varepsilon \mu(C_\varepsilon)" /> である。両者は等しい。約束 <InlineMath math="0 \cdot \infty = 0" /> のもとで、<InlineMath math="[0, \infty]" /> の分配法則はすべて成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                Example 2.3-1 の表示で、標準形に直さずに積分してみます。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (表示の比較)">
                <p><InlineMath math="s = 3 \cdot \mathbf{1}_{[0, 2)} + 2 \cdot \mathbf{1}_{[1, 3)}" /> の標準形は Example 3.1-1 (1) の関数である。Lemma 3.1-1 より、重なりのある表示から直接</p>
                <BlockMath math="\int s \, d\lambda = 3 \cdot \lambda([0, 2)) + 2 \cdot \lambda([1, 3)) = 6 + 4 = 10" />
                <p>と計算でき、標準形による値 <InlineMath math="10" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単関数の積分の性質</h2>

            <p className="leading-relaxed">
                Lemma 3.1-1 を使うと、単関数の積分の基本性質がすぐに導けます。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (線形性・単調性)">
                <p><InlineMath math="s, t" /> を非負値単関数、<InlineMath math="c \ge 0" /> とする。</p>
                <p>(1) <InlineMath math="\int (s + t) \, d\mu = \int s \, d\mu + \int t \, d\mu" /></p>
                <p>(2) <InlineMath math="\int cs \, d\mu = c \int s \, d\mu" /></p>
                <p>(3) <InlineMath math="s \le t" /> ならば <InlineMath math="\int s \, d\mu \le \int t \, d\mu" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle s = \sum_i a_i \mathbf{1}_{A_i}" />、<InlineMath math="\displaystyle t = \sum_j b_j \mathbf{1}_{B_j}" /> を標準形とし、共通の分割 <InlineMath math="A_i \cap B_j" /> を使う（Proposition 2.3-1）。</p>
                <p>(1) <InlineMath math="\displaystyle s + t = \sum_{i,j} (a_i + b_j) \mathbf{1}_{A_i \cap B_j}" /> なので、Lemma 3.1-1 と有限加法性より</p>
                <BlockMath math="\begin{aligned} \int (s + t) &= \sum_{i,j} (a_i + b_j)\mu(A_i \cap B_j) \\ &= \sum_i a_i \mu(A_i) + \sum_j b_j \mu(B_j) \end{aligned}" />
                <p>である。</p>
                <p>(2) <InlineMath math="\displaystyle cs = \sum_i ca_i \mathbf{1}_{A_i}" /> に Lemma 3.1-1 を使う。</p>
                <p>(3) <InlineMath math="A_i \cap B_j \neq \emptyset" /> ならば、その点で <InlineMath math="a_i = s \le t = b_j" /> である。空集合の測度は <InlineMath math="0" /> なので</p>
                <BlockMath math="\sum_{i,j} a_i \mu(A_i \cap B_j) \le \sum_{i,j} b_j \mu(A_i \cap B_j)" />
                <p>であり、Lemma 3.1-1 より左辺は <InlineMath math="\int s" />、右辺は <InlineMath math="\int t" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                ルベーグ測度以外の測度でも、積分は同じように計算できます。数え上げ測度では、積分は値の和になります。
            </p>

            <ContentBox type="example" title="Example 3.1-3 (線形性の確認)">
                <p><InlineMath math="\mathbb{N}" /> 上の数え上げ測度 <InlineMath math="\#" /> について、<InlineMath math="s = \mathbf{1}_{\{1, 2\}}" />、<InlineMath math="t = 2 \cdot \mathbf{1}_{\{2, 3\}}" /> とする。<InlineMath math="\int s = 1 \cdot 2 = 2" />、<InlineMath math="\int t = 2 \cdot 2 = 4" /> である。一方 <InlineMath math="s + t = \mathbf{1}_{\{1\}} + 3 \cdot \mathbf{1}_{\{2\}} + 2 \cdot \mathbf{1}_{\{3\}}" /> なので</p>
                <BlockMath math="\int (s + t) \, d\# = 1 + 3 + 2 = 6 = 2 + 4" />
                <p>であり、Proposition 3.1-1 (1) が確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                積分する集合 <InlineMath math="E" /> を動かすと、新しい測度が得られます。この事実は §3.3 の単調収束定理の証明で使います。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (積分が定める測度)">
                <p><InlineMath math="s" /> を非負値単関数とする。<InlineMath math="E \in \mathcal{A}" /> について <InlineMath math="\displaystyle \nu(E) = \int_E s \, d\mu" /> とおくと、<InlineMath math="\nu" /> は <InlineMath math="(X, \mathcal{A})" /> 上の測度である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle s = \sum_i a_i \mathbf{1}_{A_i}" /> を標準形とすると <InlineMath math="\displaystyle s \mathbf{1}_E = \sum_i a_i \mathbf{1}_{A_i \cap E}" /> なので、Lemma 3.1-1 より</p>
                <BlockMath math="\nu(E) = \sum_{i=1}^m a_i \mu(A_i \cap E)" />
                <p>である。<InlineMath math="\nu(\emptyset) = 0" /> は明らかである。<InlineMath math="\displaystyle E = \bigcup_n E_n" />（互いに素）ならば、各 <InlineMath math="i" /> について <InlineMath math="\displaystyle \mu(A_i \cap E) = \sum_n \mu(A_i \cap E_n)" /> であり、非負項の級数を有限個足し合わせるときは項ごとに足してよいので</p>
                <BlockMath math="\nu(E) = \sum_n \sum_i a_i \mu(A_i \cap E_n) = \sum_n \nu(E_n)" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="s" /> は、ルベーグ測度に重みを付ける「密度」の役割を果たします。
            </p>

            <ContentBox type="example" title="Example 3.1-4 (密度による測度)">
                <p><InlineMath math="s = 2 \cdot \mathbf{1}_{[0, 1]}" />、<InlineMath math="\displaystyle \nu(E) = \int_E s \, d\lambda" /> とすると、<InlineMath math="\nu(E) = 2\lambda(E \cap [0, 1])" /> である。たとえば</p>
                <BlockMath math="\nu([1/2, 3]) = 2 \lambda([1/2, 1]) = 1" />
                <p>であり、<InlineMath math="\nu(\mathbb{R}) = 2" />、<InlineMath math="\nu([5, 6]) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                単関数の積分は、リーマン積分の出発点である階段関数の積分を一般化したものです。
            </p>

            <ContentBox type="remark" title="リーマン積分の階段関数との関係">
                <p>リーマン積分では、区間 <InlineMath math="I_i" /> の上で一定値 <InlineMath math="c_i" /> をとる階段関数の積分を <InlineMath math="\sum c_i |I_i|" /> と定めます。単関数の積分は、区間 <InlineMath math="I_i" /> を任意の可測集合 <InlineMath math="A_i" /> に、長さ <InlineMath math="|I_i|" /> を測度 <InlineMath math="\mu(A_i)" /> に置き換えたものです。この一般化により、<InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> のような関数も単関数として積分でき、さらに数え上げ測度や確率測度など、長さ以外の測度に対しても同じ枠組みで積分を扱えます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「単関数の積分」について見てきました。最後に、要点をまとめておきます。次の §3.2 では「非負値可測関数の積分」を扱います。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非負値単関数の積分を、標準形を用いて <InlineMath math="\int s = \sum a_i \mu(A_i)" /> と定める。約束 <InlineMath math="0 \cdot \infty = 0" /> を使う。</li>
                    <li>積分は表示によらず、互いに素でない表示 <InlineMath math="\sum b_j \mathbf{1}_{B_j}" /> から計算してもよい。</li>
                    <li>単関数の積分は線形（非負係数）かつ単調である。</li>
                    <li><InlineMath math="\displaystyle E \mapsto \int_E s \, d\mu" /> は測度になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
