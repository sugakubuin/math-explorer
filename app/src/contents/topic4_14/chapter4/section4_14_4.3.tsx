import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4149 } from '../figures/Figures';

export default function Content4_14_4_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">群環の余積は <InlineMath math="g \mapsto g \otimes g" /> でした。しかしここには、群の大切な性質である逆元の存在がまだ反映されていません。モノイドの場合も、同じ式で双代数ができるからです。逆元に当たる構造を線形写像の言葉で表すのが、アンチポードです。</p>

            <p className="leading-relaxed">アンチポードの条件を見通しよく述べるために、余代数から代数への線形写像に、新しい積を入れます。</p>

            <p className="leading-relaxed">この節では、まず畳み込み積の性質を確かめ、アンチポードを定義します。次に、アンチポードが存在すれば一意であること、積の順序を逆にすることを示します。これらは、群の逆元がもつ性質を、元を使わずに言い直したものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">畳み込み積とホップ代数</h2>

            <ContentBox type="proposition" title="Proposition 4.3-1 (畳み込み積)">
                <p>余代数 <InlineMath math="C" /> と代数 <InlineMath math="A" /> に対し、<InlineMath math="\mathrm{Hom}(C, A)" /> は積</p>
                <BlockMath math="(f * g)(x) = \sum f(x_{(1)}) \, g(x_{(2)})" />
                <p className="mt-2">と単位元 <InlineMath math="\eta \circ \varepsilon" /> で代数になる。この積を<b>畳み込み積</b>（convolution product）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f * g = \mu \circ (f \otimes g) \circ \Delta" /> なので線形である。<InlineMath math="(f * g) * h" /> と <InlineMath math="f * (g * h)" /> は、余結合法則により、ともに <InlineMath math="x" /> を3つに分けて <InlineMath math="f, g, h" /> を作用させて掛けたものになる。単位元の条件は、余単位の条件から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">双代数 <InlineMath math="H" /> では、<InlineMath math="\mathrm{Hom}(H, H)" /> にこの積が入り、恒等写像 <InlineMath math="\mathrm{id}" /> も元の一つです。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (ホップ代数)">
                <p>双代数 <InlineMath math="H" /> の線形写像 <InlineMath math="S : H \to H" /> が</p>
                <BlockMath math="S * \mathrm{id} = \eta \circ \varepsilon = \mathrm{id} * S" />
                <p className="mt-2">を満たすとき、<InlineMath math="S" /> を<b>アンチポード</b>（antipode、対蹠射）という。アンチポードをもつ双代数を<b>ホップ代数</b>（Hopf algebra）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (群環と多項式環のアンチポード)">
                <p>群環 <InlineMath math="K[G]" /> では <InlineMath math="S g = g^{-1}" /> がアンチポードになる。実際 <InlineMath math="S(g) g = 1 = \varepsilon(g) 1" /> である。多項式環 <InlineMath math="K[x]" /> では <InlineMath math="S x^n = (-x)^n" /> とすればよい。<InlineMath math="n \geq 1" /> のとき</p>
                <BlockMath math="\sum_{k=0}^{n} \binom{n}{k} (-x)^k x^{n-k} = (x - x)^n = 0" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <p className="leading-relaxed">条件を図式にすると、次のようになります。<InlineMath math="x" /> を分けて、片方に <InlineMath math="S" /> を施してから掛け合わせると、<InlineMath math="\varepsilon(x) 1" /> になります。</p>

            <Figure label="Figure 4.3-1" caption={<>アンチポードの条件。上下2つの道は、中央の道 <InlineMath math="\eta \circ \varepsilon" /> と一致する</>}>
                <Fig4149 />
            </Figure>

            <p className="leading-relaxed">アンチポードは、付け加える構造のように見えますが、実は双代数だけから決まります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アンチポードの性質</h2>

            <ContentBox type="theorem" title="Theorem 4.3-1 (アンチポードの一意性)">
                <p>双代数のアンチポードは、存在すればただ一つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S" /> は、畳み込み積の代数 <InlineMath math="\mathrm{Hom}(H, H)" /> の中の <InlineMath math="\mathrm{id}" /> の逆元である。代数の逆元は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">群の逆元は <InlineMath math="(gh)^{-1} = h^{-1} g^{-1}" /> を満たしました。これは、逆元をとる操作が、掛け算の順序を入れ替えることを意味します。同じ性質がアンチポードにも成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (アンチポードは反準同型)">
                <p>ホップ代数のアンチポード <InlineMath math="S" /> は、<InlineMath math="S(1) = 1" /> と</p>
                <BlockMath math="S(x y) = S(y) \, S(x)" />
                <p className="mt-2">を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Delta 1 = 1 \otimes 1" /> だから <InlineMath math="S(1) 1 = \varepsilon(1) 1" /> で、<InlineMath math="S(1) = 1" /> である。</p>
                <p className="mt-2"><InlineMath math="H \otimes H" /> は <InlineMath math="\displaystyle \Delta(x \otimes y) = \sum (x_{(1)} \otimes y_{(1)}) \otimes (x_{(2)} \otimes y_{(2)})" /> で余代数になる。<InlineMath math="\mathrm{Hom}(H \otimes H, H)" /> の元を <InlineMath math="F(x \otimes y) = xy" />、<InlineMath math="G(x \otimes y) = S(xy)" />、<InlineMath math="R(x \otimes y) = S(y) S(x)" /> とする。<InlineMath math="\Delta" /> が代数準同型であることから、<InlineMath math="G * F = \eta \varepsilon" /> である。また</p>
                <BlockMath math="\begin{aligned} (F * R)(x \otimes y) &= \sum x_{(1)} y_{(1)} S(y_{(2)}) S(x_{(2)}) \\ &= \varepsilon(y) \sum x_{(1)} S(x_{(2)}) \\ &= \varepsilon(x) \, \varepsilon(y) \, 1 \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="G = G * (F * R) = (G * F) * R = R" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">群の逆元は <InlineMath math="2" /> 回とればもとに戻ります。ホップ代数では、条件が必要です。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (2回のアンチポード)">
                <p><InlineMath math="H" /> が可換または余可換ならば、<InlineMath math="S^2 = \mathrm{id}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>定理より</p>
                <BlockMath math="(S * S^2)(x) = S \Big( \sum S(x_{(2)}) \, x_{(1)} \Big)" />
                <p className="mt-2">である。可換ならば括弧内は <InlineMath math="\displaystyle \sum x_{(1)} S(x_{(2)})" /> に等しく、余可換ならば <InlineMath math="\displaystyle \sum S(x_{(1)}) x_{(2)}" /> に等しい。どちらも <InlineMath math="\varepsilon(x) 1" /> なので、<InlineMath math="S * S^2 = \eta \varepsilon" /> である。<InlineMath math="S" /> の逆元は <InlineMath math="\mathrm{id}" /> だから、<InlineMath math="S^2 = \mathrm{id}" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、具体的なホップ代数を作るときに便利な補題を準備します。アンチポードの条件は、すべての元で確かめなくても、生成元で確かめれば十分です。</p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (生成元での確認)">
                <p>双代数 <InlineMath math="H" /> が代数として集合 <InlineMath math="X" /> で生成され、線形写像 <InlineMath math="S" /> が <InlineMath math="S(1) = 1" />、<InlineMath math="S(ab) = S(b) S(a)" /> を満たすとする。<InlineMath math="X" /> の各元で <InlineMath math="S * \mathrm{id} = \eta \varepsilon = \mathrm{id} * S" /> の両式が成り立てば、<InlineMath math="S" /> はアンチポードである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>条件を満たす元の全体は、<InlineMath math="1" /> を含む部分空間である。<InlineMath math="x, y" /> が条件を満たすとすると</p>
                <BlockMath math="\begin{aligned} &\sum S(x_{(1)} y_{(1)}) x_{(2)} y_{(2)} \\ &= \sum S(y_{(1)}) S(x_{(1)}) x_{(2)} y_{(2)} \\ &= \varepsilon(x) \sum S(y_{(1)}) y_{(2)} \\ &= \varepsilon(xy) \, 1 \end{aligned}" />
                <p className="mt-2">である。もう一方の式も同様に示せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題により、次の節では長い計算をせずに、生成元の上の確認だけで多くの例を扱えます。</p>

            <ContentBox type="remark" title="群の表現との関係">
                <p>ホップ代数 <InlineMath math="H" /> の加群には、自然な操作が定まります。余積を使うと2つの加群のテンソル積が加群になり、余単位は自明な表現を与え、アンチポードは双対空間を加群にします。群の表現のテンソル積、自明表現、双対表現は、この一般的な構成の特別な場合です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、この章で目標としていた具体例をまとめて調べます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>畳み込み積により <InlineMath math="\mathrm{Hom}(C, A)" /> は代数になる。</li>
                    <li>アンチポードは <InlineMath math="\mathrm{id}" /> の畳み込み逆元で、存在すれば一意である。</li>
                    <li>アンチポードは積の順序を逆にし、可換または余可換なら <InlineMath math="S^2 = \mathrm{id}" /> である。</li>
                    <li>アンチポードの条件は、反準同型ならば生成元で確かめればよい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
