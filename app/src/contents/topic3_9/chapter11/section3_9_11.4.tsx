import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FiniteAbelianGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                アーベル群は <InlineMath math="\mathbb{Z}" />-加群であり、<InlineMath math="\mathbb{Z}" /> は PID です。したがって前節の構造定理から、有限生成アーベル群の完全な分類が得られます。この節ではその基本定理を述べ、有限アーベル群の数え上げや、体の乗法群の構造に応用します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本定理</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> の単元は <InlineMath math="\pm 1" /> なので、単因子や素因子は正の整数として一意に選べます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.4-1 (有限生成アーベル群の基本定理)">
                <p>有限生成アーベル群 <InlineMath math="A" /> は</p>
                <BlockMath math="A \cong \mathbb{Z}^r \oplus \mathbb{Z}/d_1\mathbb{Z} \oplus \cdots \oplus \mathbb{Z}/d_k\mathbb{Z}" />
                <p>（<InlineMath math="d_i \geq 2" />、<InlineMath math="d_1 \mid d_2 \mid \cdots \mid d_k" />）と一意に表される。また</p>
                <BlockMath math="A \cong \mathbb{Z}^r \oplus \mathbb{Z}/p_1^{e_1}\mathbb{Z} \oplus \cdots \oplus \mathbb{Z}/p_t^{e_t}\mathbb{Z}" />
                <p>（<InlineMath math="p_i" /> は素数、<InlineMath math="e_i \geq 1" />）とも並べ替えを除いて一意に表される。<InlineMath math="A" /> が有限であることは <InlineMath math="r = 0" /> と同値で、このとき <InlineMath math="|A| = d_1 \cdots d_k = p_1^{e_1} \cdots p_t^{e_t}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>アーベル群と <InlineMath math="\mathbb{Z}" />-加群は同じものであり（Example 10.1-1）、群の同型と <InlineMath math="\mathbb{Z}" />-加群の同型も一致する。<InlineMath math="\mathbb{Z}" /> は PID なので、Theorem 11.3-1 と Theorem 11.3-2 を適用し、単因子と素因子を正にとればよい。<InlineMath math="\mathbb{Z}^r" /> は <InlineMath math="r \geq 1" /> なら無限集合で、<InlineMath math="\mathbb{Z}/d\mathbb{Z}" /> は位数 <InlineMath math="d" /> の有限集合なので、残りの主張も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                素因子版を使うと、与えられた位数の有限アーベル群を数え上げられます。素数 <InlineMath math="p" /> ごとに、<InlineMath math="p" /> の指数の分割を選べばよいのです。
            </p>

            <ContentBox type="example" title="Example 11.4-1 (位数 72 のアーベル群)">
                <p><InlineMath math="72 = 2^3 \cdot 3^2" /> である。位数 <InlineMath math="72" /> のアーベル群の素因子のうち、<InlineMath math="2" /> の冪の指数の和は <InlineMath math="3" />、<InlineMath math="3" /> の冪の指数の和は <InlineMath math="2" /> である。<InlineMath math="3" /> の分割は <InlineMath math="3,\ 2 + 1,\ 1 + 1 + 1" /> の 3 通り、<InlineMath math="2" /> の分割は <InlineMath math="2,\ 1 + 1" /> の 2 通りなので、同型類は <InlineMath math="3 \times 2 = 6" /> 個である。単因子で書くと次のとおりである（<InlineMath math="\mathbb{Z}/n" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の略記）。</p>
                <BlockMath math="\begin{aligned} &\mathbb{Z}/72, \quad \mathbb{Z}/2 \oplus \mathbb{Z}/36, \\ &\mathbb{Z}/2 \oplus \mathbb{Z}/2 \oplus \mathbb{Z}/18, \quad \mathbb{Z}/3 \oplus \mathbb{Z}/24, \\ &\mathbb{Z}/6 \oplus \mathbb{Z}/12, \quad \mathbb{Z}/2 \oplus \mathbb{Z}/6 \oplus \mathbb{Z}/6 \end{aligned}" />
                <p>たとえば素因子 <InlineMath math="4, 2, 3, 3" /> からは、最大の冪の積 <InlineMath math="4 \cdot 3 = 12" /> と残りの積 <InlineMath math="2 \cdot 3 = 6" /> により <InlineMath math="\mathbb{Z}/6 \oplus \mathbb{Z}/12" /> を得る。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.4-2 (関係で与えられたアーベル群)">
                <p>生成元 <InlineMath math="x, y" /> と関係 <InlineMath math="2x + 4y = 0" />、<InlineMath math="6x + 8y = 0" /> をもつアーベル群 <InlineMath math="A" /> の表示行列は、関係の係数を列に並べた</p>
                <BlockMath math="\begin{pmatrix} 2 & 6 \\ 4 & 8 \end{pmatrix}" />
                <p>である。成分の最大公約数は <InlineMath math="D_1 = 2" />、行列式は <InlineMath math="16 - 24 = -8" /> なので <InlineMath math="D_2 = 8" /> であり、Proposition 11.2-1 より単因子は <InlineMath math="2, 8/2 = 4" /> である。よって <InlineMath math="A \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">
                一般の有限群では、位数の約数を位数とする部分群が存在するとは限りません（交代群 <InlineMath math="A_4" /> は位数 <InlineMath math="6" /> の部分群をもちません）。アーベル群ではラグランジュの定理の逆が成り立ちます。
            </p>

            <ContentBox type="corollary" title="Corollary 11.4-1 (ラグランジュの定理の逆)">
                <p>有限アーベル群 <InlineMath math="A" /> と <InlineMath math="|A|" /> の任意の正の約数 <InlineMath math="m" /> に対し、位数 <InlineMath math="m" /> の部分群が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 11.4-1 より <InlineMath math="\displaystyle A \cong \bigoplus_{i=1}^{t} \mathbb{Z}/p_i^{e_i}\mathbb{Z}" /> としてよい。<InlineMath math="\displaystyle m = \prod_p p^{a_p}" /> と素因数分解すると、<InlineMath math="m \mid |A|" /> より各素数 <InlineMath math="p" /> について <InlineMath math="\displaystyle a_p \leq \sum_{p_i = p} e_i" /> である。そこで <InlineMath math="0 \leq f_i \leq e_i" /> を、各 <InlineMath math="p" /> について <InlineMath math="\displaystyle \sum_{p_i = p} f_i = a_p" /> となるように選ぶ（<InlineMath math="p_i = p" /> となる <InlineMath math="i" /> について順に <InlineMath math="e_i" /> を使い切っていけばよい）。巡回群 <InlineMath math="\mathbb{Z}/p_i^{e_i}\mathbb{Z}" /> は、<InlineMath math="\overline{p_i^{e_i - f_i}}" /> が生成する位数 <InlineMath math="p_i^{f_i}" /> の部分群 <InlineMath math="H_i" /> をもつ。<InlineMath math="\displaystyle H = \bigoplus_i H_i" /> は位数 <InlineMath math="\displaystyle \prod_i p_i^{f_i} = \prod_p p^{a_p} = m" /> の部分群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                基本定理と、多項式の根の個数の評価を組み合わせると、体の乗法群について重要な結論が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 11.4-2 (体の乗法群の有限部分群)">
                <p>体 <InlineMath math="K" /> の乗法群 <InlineMath math="K^\times" /> の有限部分群 <InlineMath math="G" /> は巡回群である。特に有限体の乗法群は巡回群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G" /> は有限アーベル群なので、Theorem 11.4-1 より <InlineMath math="G \cong \mathbb{Z}/d_1\mathbb{Z} \oplus \cdots \oplus \mathbb{Z}/d_k\mathbb{Z}" />（<InlineMath math="d_1 \mid \cdots \mid d_k" />、<InlineMath math="d_i \geq 2" />）と書ける（<InlineMath math="G" /> が単位群なら明らか）。右辺の任意の元は <InlineMath math="d_k" /> 倍で <InlineMath math="0" /> になるので、<InlineMath math="G" /> の任意の元 <InlineMath math="g" /> は <InlineMath math="g^{d_k} = 1" /> を満たす。すなわち <InlineMath math="G" /> の <InlineMath math="d_1 \cdots d_k" /> 個の元はすべて <InlineMath math="x^{d_k} - 1" /> の根である。Corollary 4.2-1 より根はたかだか <InlineMath math="d_k" /> 個なので <InlineMath math="d_1 \cdots d_k \leq d_k" /> であり、<InlineMath math="d_i \geq 2" /> より <InlineMath math="k = 1" /> である。よって <InlineMath math="G \cong \mathbb{Z}/d_1\mathbb{Z}" /> は巡回群である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> が体でない場合には、単元群は巡回群とは限りません。
            </p>

            <ContentBox type="example" title="Example 11.4-3 (単元群が巡回群かどうか)">
                <p>(1) <InlineMath math="\mathbb{F}_7 = \mathbb{Z}/7\mathbb{Z}" /> で <InlineMath math="3" /> の冪を計算すると</p>
                <BlockMath math="3^1, 3^2, \ldots, 3^6 \equiv 3, 2, 6, 4, 5, 1 \pmod 7" />
                <p>となり、<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^\times" /> の 6 個の元がすべて現れる。よって <InlineMath math="(\mathbb{Z}/7\mathbb{Z})^\times = \langle 3 \rangle" /> は巡回群であり、Corollary 11.4-2 と整合する。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times = \{1, 3, 5, 7\}" /> では <InlineMath math="3^2 = 9 \equiv 1" />、<InlineMath math="5^2 = 25 \equiv 1" />、<InlineMath math="7^2 = 49 \equiv 1" /> なので、位数 4 の元がなく巡回群でない。基本定理より <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}" /> である。<InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> は体でないので、Corollary 11.4-2 には反しない。実際 <InlineMath math="x^2 - 1" /> は <InlineMath math="\mathbb{Z}/8\mathbb{Z}" /> で 4 個の根をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基本定理は群論からも証明できますが、環論の立場では構造定理の特別な場合として得られます。
            </p>

            <ContentBox type="remark" title="群論との関係と有限生成でないアーベル群">
                <p>直積分解には判定条件がありました（3-8 群論II §4.1）。有限アーベル群の基本定理は、群論の範囲でもシロー部分群への分解と巡回群への分解を組み合わせて証明できますが、ここでは表示行列とスミス標準形により、生成元と関係から具体的に群を決定できるという利点があります。一方、有限生成でないアーベル群は巡回群の直和になるとは限りません。たとえば <InlineMath math="\mathbb{Q}" /> はねじれがないのに自由加群ではなく（Example 10.3-3）、巡回群の直和にも分解できません（<InlineMath math="0" /> でない 2 つの部分群は必ず <InlineMath math="0" /> でない共通元をもつためです）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§11.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限生成アーベル群は <InlineMath math="\displaystyle \mathbb{Z}^r \oplus \bigoplus_i \mathbb{Z}/d_i\mathbb{Z}" />（<InlineMath math="d_1 \mid \cdots \mid d_k" />）と一意に分解され、素数冪の巡回群の直和としても一意に分解される。</li>
                    <li>位数 <InlineMath math="n" /> のアーベル群の個数は、<InlineMath math="n" /> の素因数分解の各指数の分割の個数の積である。</li>
                    <li>有限アーベル群は位数の任意の約数を位数とする部分群をもつ。</li>
                    <li>体の乗法群の有限部分群は巡回群であり、特に有限体の乗法群は巡回群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
