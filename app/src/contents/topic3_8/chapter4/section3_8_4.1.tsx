import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DirectProductDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                2 つの群から新しい群を作る最も基本的な方法は直積です。逆に、与えられた群が小さな群の直積に分解できれば、その構造は部品の構造に帰着します。この節では、外部直積と内部直積の関係を整理し、群が直積に分解されるための判定条件を与えます。次節では、直積の条件を弱めた半直積を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">外部直積と内部直積</h2>

            <p className="leading-relaxed">
                群 <InlineMath math="H, K" /> の直積 <InlineMath math="H \times K" />（2-8 群論I の Definition 1.2-6）は、成分ごとの積 <InlineMath math="(h, k)(h', k') = (hh', kk')" /> で群になります。既存の群から外側に組み立てるので、これを外部直積（external direct product）ともいいます。まず、直積の中にもとの群がどのように入っているかを確かめます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (外部直積の性質)">
                <p>群 <InlineMath math="H, K" /> の直積 <InlineMath math="G = H \times K" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\bar{H} = H \times \{e\}" /> と <InlineMath math="\bar{K} = \{e\} \times K" /> は <InlineMath math="G" /> の正規部分群であり、<InlineMath math="\bar{H} \cong H" />、<InlineMath math="\bar{K} \cong K" /> である。</p>
                <p>(2) <InlineMath math="\bar{H} \cap \bar{K} = \{(e, e)\}" /> かつ <InlineMath math="\bar{H}\bar{K} = G" /> である。</p>
                <p>(3) <InlineMath math="h, k" /> の位数が有限なら、<InlineMath math="(h, k)" /> の位数は <InlineMath math="h" /> の位数と <InlineMath math="k" /> の位数の最小公倍数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 射影 <InlineMath math="\pi_K : H \times K \to K" />、<InlineMath math="(h, k) \mapsto k" /> は準同型であり、その核は <InlineMath math="\bar{H}" /> である。準同型の核は正規部分群なので（2-8 群論I の Theorem 5.2-1）、<InlineMath math="\bar{H}" /> は正規部分群である。<InlineMath math="h \mapsto (h, e)" /> は <InlineMath math="H" /> から <InlineMath math="\bar{H}" /> への同型である。<InlineMath math="\bar{K}" /> についても同様である。</p>
                <p className="mt-4">(2) 共通部分の元は第 1 成分も第 2 成分も単位元である。また <InlineMath math="(h, k) = (h, e)(e, k)" /> なので <InlineMath math="\bar{H}\bar{K} = G" /> である。</p>
                <p className="mt-4">(3) <InlineMath math="h, k" /> の位数を <InlineMath math="a, b" /> とする。<InlineMath math="(h, k)^n = (h^n, k^n)" /> が単位元になるのは <InlineMath math="h^n = e" /> かつ <InlineMath math="k^n = e" />、すなわち <InlineMath math="a \mid n" /> かつ <InlineMath math="b \mid n" /> のときである。そのような正の整数 <InlineMath math="n" /> の最小値は <InlineMath math="\mathrm{lcm}(a, b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) を使うと、直積が巡回群になるかどうかを元の位数から判定できます。
            </p>

            <ContentBox type="example" title="Example 4.1-1 (位数 8 の 2 つのアーベル群)">
                <p><InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}" /> の元 <InlineMath math="(a, b)" /> の位数は、<InlineMath math="a" /> の位数（1 か 2）と <InlineMath math="b" /> の位数（1、2、4 のいずれか）の最小公倍数なので、高々 4 である。一方 <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> には位数 8 の元 1 がある。同型写像は元の位数を保つので、<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> は位数が同じでも同型でない。これは <InlineMath math="\gcd(2, 4) \neq 1" /> の場合の 2-8 群論I の Theorem 5.3-2 の具体例である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 4.1-1 の (1)(2) の性質を、与えられた群の中の部分群について要求したものが内部直積です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (内部直積)">
                <p>群 <InlineMath math="G" /> の正規部分群 <InlineMath math="H, K" /> が</p>
                <BlockMath math="H \cap K = \{e\}, \qquad HK = G" />
                <p>を満たすとき、<InlineMath math="G" /> は <InlineMath math="H" /> と <InlineMath math="K" /> の内部直積（internal direct product）であるという。ここで <InlineMath math="HK = \{hk \mid h \in H, k \in K\}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (内部直積の例)">
                <p>(1) <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> の部分群 <InlineMath math="H = \{0, 3\}" /> と <InlineMath math="K = \{0, 2, 4\}" /> は、アーベル群の部分群なので正規である。位数 2 と 3 の部分群の共通部分は <InlineMath math="\{0\}" /> であり、<InlineMath math="1 = 3 + 4" /> なので <InlineMath math="H + K" /> は生成元 1 を含み全体に等しい。よって <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> は <InlineMath math="H" /> と <InlineMath math="K" /> の内部直積である。</p>
                <p>(2) クラインの四元群 <InlineMath math="V_4 = \{e, a, b, ab\}" />（<InlineMath math="a^2 = b^2 = e" />、<InlineMath math="ab = ba" />）は、<InlineMath math="\langle a \rangle" /> と <InlineMath math="\langle b \rangle" /> の内部直積である。共通部分は <InlineMath math="\{e\}" /> で、積 <InlineMath math="\{e, a\}\{e, b\}" /> は 4 個の元をすべて含む。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内部直積は外部直積と同型になります。証明の要点は、正規部分群の共通部分が自明なら、2 つの部分群の元どうしが可換になることです。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (内部直積と外部直積)">
                <p><InlineMath math="G" /> が正規部分群 <InlineMath math="H, K" /> の内部直積なら、写像</p>
                <BlockMath math="\mu : H \times K \to G, \quad (h, k) \mapsto hk" />
                <p>は群の同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="h \in H" />、<InlineMath math="k \in K" /> とする。交換子 <InlineMath math="hkh^{-1}k^{-1}" /> は、<InlineMath math="(hkh^{-1})k^{-1}" /> と見ると <InlineMath math="K" /> の正規性から <InlineMath math="K" /> に属し、<InlineMath math="h(kh^{-1}k^{-1})" /> と見ると <InlineMath math="H" /> の正規性から <InlineMath math="H" /> に属する。よって交換子は <InlineMath math="H \cap K = \{e\}" /> に属し、<InlineMath math="hk = kh" /> である。</p>
                <p className="mt-4">準同型であること：<InlineMath math="k" /> と <InlineMath math="h'" /> が可換なので</p>
                <BlockMath math="\begin{aligned} \mu(h, k)\,\mu(h', k') &= h k h' k' \\ &= hh'\,kk' = \mu(hh', kk') \end{aligned}" />
                <p>である。単射であること：<InlineMath math="hk = e" /> なら <InlineMath math="h = k^{-1} \in H \cap K = \{e\}" /> なので <InlineMath math="h = k = e" /> であり、核は自明である。全射であること：<InlineMath math="HK = G" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理の仮定で、2 つの部分群がともに正規であることは欠かせません。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-3 (<InlineMath math="S_3" /> は内部直積でない)</span>}>
                <p><InlineMath math="S_3" /> の部分群 <InlineMath math="A_3 = \langle (1\,2\,3) \rangle" /> と <InlineMath math="K = \{e, (1\,2)\}" /> は、共通部分が <InlineMath math="\{e\}" /> で、<InlineMath math="|A_3K| = 3 \times 2 = 6" /> より <InlineMath math="A_3K = S_3" /> を満たす。しかし <InlineMath math="(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin K" /> なので <InlineMath math="K" /> は正規でなく、<InlineMath math="S_3" /> は <InlineMath math="A_3" /> と <InlineMath math="K" /> の内部直積ではない。実際、<InlineMath math="S_3" /> は非可換なので、アーベル群 <InlineMath math="\mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> と同型でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限個の直積分解</h2>

            <p className="leading-relaxed">
                群を直積に分解していくと、やがてそれ以上分解できない部品にたどり着きます。そのような部品に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (直既約)">
                <p>自明でない群 <InlineMath math="G" /> が、<InlineMath math="\{e\}" /> でない 2 つの正規部分群の内部直積として書けないとき、<InlineMath math="G" /> は直既約（directly indecomposable）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (直既約な群)">
                <p>(1) 素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Z}/p^n\mathbb{Z}" /> の部分群は <InlineMath math="p^i\mathbb{Z}/p^n\mathbb{Z}" />（<InlineMath math="0 \leq i \leq n" />）であり、包含関係で一列に並ぶ。<InlineMath math="\{0\}" /> でない 2 つの部分群は、小さい方の部分群（<InlineMath math="\{0\}" /> でない）を共通部分にもつので、内部直積の条件 <InlineMath math="H \cap K = \{0\}" /> を満たさない。よって直既約である。</p>
                <p>(2) <InlineMath math="S_3" /> の正規部分群は <InlineMath math="\{e\}" />、<InlineMath math="A_3" />、<InlineMath math="S_3" /> だけである。<InlineMath math="\{e\}" /> でない 2 つの正規部分群の共通部分は <InlineMath math="A_3" /> を含むので、<InlineMath math="S_3" /> は直既約である。</p>
                <p>(3) 四元数群 <InlineMath math="Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}" /> の <InlineMath math="\{1\}" /> でない部分群は、位数 2 の元 <InlineMath math="-1" /> をすべて含む（<InlineMath math="-1" /> 以外の非単位元は位数 4 で、その 2 乗が <InlineMath math="-1" />）。よって 2 つの非自明な部分群の共通部分は <InlineMath math="\{\pm 1\}" /> を含み、<InlineMath math="Q_8" /> は直既約である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                3 つ以上の部分群への分解も、Theorem 4.1-1 を繰り返し使って扱えます。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (有限個の内部直積)">
                <p>群 <InlineMath math="G" /> の正規部分群 <InlineMath math="H_1, \ldots, H_n" /> が <InlineMath math="G = H_1H_2 \cdots H_n" /> を満たし、各 <InlineMath math="i" /> について</p>
                <BlockMath math="H_i \cap (H_1 \cdots H_{i-1}H_{i+1} \cdots H_n) = \{e\}" />
                <p>であるとする。このとき <InlineMath math="(h_1, \ldots, h_n) \mapsto h_1 \cdots h_n" /> は同型 <InlineMath math="H_1 \times \cdots \times H_n \to G" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> は明らかである。<InlineMath math="n \geq 2" /> とし、<InlineMath math="K = H_1 \cdots H_{n-1}" /> とおく。<InlineMath math="i \neq j" /> なら <InlineMath math="H_i \cap H_j \subset H_i \cap (\cdots) = \{e\}" /> なので、Theorem 4.1-1 の証明と同じ議論で <InlineMath math="H_i" /> と <InlineMath math="H_j" /> の元は可換である。よって <InlineMath math="K" /> は部分群であり、正規部分群の積なので <InlineMath math="gKg^{-1} = (gH_1g^{-1}) \cdots (gH_{n-1}g^{-1}) = K" /> より正規である。</p>
                <p className="mt-4">仮定より <InlineMath math="H_n \cap K = \{e\}" />、<InlineMath math="KH_n = G" /> なので、Theorem 4.1-1 より <InlineMath math="K \times H_n \cong G" /> である。さらに <InlineMath math="H_1, \ldots, H_{n-1}" /> は <InlineMath math="K" /> の正規部分群である。<InlineMath math="i \leq n - 1" /> について、<InlineMath math="H_i" /> と「<InlineMath math="H_j" />（<InlineMath math="j \leq n - 1" />、<InlineMath math="j \neq i" />）の積」との共通部分は、仮定の共通部分に含まれるので自明である。帰納法の仮定より <InlineMath math="H_1 \times \cdots \times H_{n-1} \cong K" /> であり、合わせて主張を得る。同型が <InlineMath math="(h_1, \ldots, h_n) \mapsto h_1 \cdots h_n" /> で与えられることも、構成からわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                巡回群を素数ごとに分解する例で確かめます。
            </p>

            <ContentBox type="example" title="Example 4.1-5 (位数 30 の巡回群の分解)">
                <p><InlineMath math="G = \mathbb{Z}/30\mathbb{Z}" /> の部分群 <InlineMath math="H_1 = \langle 15 \rangle" />（位数 2）、<InlineMath math="H_2 = \langle 10 \rangle" />（位数 3）、<InlineMath math="H_3 = \langle 6 \rangle" />（位数 5）を考える。<InlineMath math="H_2 + H_3 = \langle 2 \rangle" /> は位数 15 で、<InlineMath math="H_1" /> との共通部分は位数が 2 と 15 の公約数なので自明である。他の組合せも同様に、共通部分の位数は互いに素な数の公約数で 1 になる。また <InlineMath math="15 + 10 + 6 = 31 \equiv 1" /> より和は全体である。Proposition 4.1-2 より</p>
                <BlockMath math="\mathbb{Z}/30\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アーベル群については、この分解がいつでも最後まで実行できることが知られています。
            </p>

            <ContentBox type="remark" title="有限アーベル群の基本定理">
                <p>有限アーベル群は、素数冪位数の巡回群 <InlineMath math="\mathbb{Z}/p^k\mathbb{Z}" /> の直積に分解され、現れる因子は並べ方を除いて一意的です。Example 4.1-4 (1) より <InlineMath math="\mathbb{Z}/p^k\mathbb{Z}" /> は直既約なので、これは有限アーベル群の直既約分解を与えます。たとえば位数 8 のアーベル群は <InlineMath math="\mathbb{Z}/8\mathbb{Z}" />、<InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />、<InlineMath math="(\mathbb{Z}/2\mathbb{Z})^3" /> の 3 種類です。この定理は単項イデアル整域上の加群の構造定理の特別な場合として、環論で証明します。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「直積と直積分解」の内容を、次にまとめます。続く §4.2 では「半直積」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>外部直積 <InlineMath math="H \times K" /> では、<InlineMath math="H \times \{e\}" /> と <InlineMath math="\{e\} \times K" /> が正規部分群で、元の位数は成分の位数の最小公倍数である。</li>
                    <li>正規部分群 <InlineMath math="H, K" /> が <InlineMath math="H \cap K = \{e\}" />、<InlineMath math="HK = G" /> を満たせば、<InlineMath math="G \cong H \times K" /> である。</li>
                    <li>直積に分解できない群を直既約という。<InlineMath math="\mathbb{Z}/p^n\mathbb{Z}" />、<InlineMath math="S_3" />、<InlineMath math="Q_8" /> は直既約である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
