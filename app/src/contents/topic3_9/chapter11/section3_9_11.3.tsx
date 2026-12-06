import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function StructureTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                スミス標準形を表示行列に適用すると、PID 上の有限生成加群が巡回加群の直和に分解されます。この節では、この構造定理を単因子による形と素因子による形の 2 通りで述べ、分解に現れる不変量が加群から一意に定まることを証明します。<InlineMath math="R" /> は PID とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単因子版</h2>

            <p className="leading-relaxed">
                加群の元のうち、<InlineMath math="0" /> でないスカラーで消えるものを区別しておきます。
            </p>

            <ContentBox type="definition" title="Definition 11.3-1 (ねじれ元とねじれ部分加群)">
                <p><InlineMath math="R" /> を整域、<InlineMath math="M" /> を <InlineMath math="R" />-加群とする。<InlineMath math="rm = 0" /> となる <InlineMath math="r \neq 0" /> が存在する元 <InlineMath math="m" /> を<b>ねじれ元</b>（torsion element）という。ねじれ元全体 <InlineMath math="T(M)" /> は部分加群であり（<InlineMath math="rm = 0" />、<InlineMath math="sn = 0" /> なら <InlineMath math="rs(m + n) = 0" /> で <InlineMath math="rs \neq 0" />）、<b>ねじれ部分加群</b>という。<InlineMath math="T(M) = 0" /> のとき <InlineMath math="M" /> は<b>ねじれがない</b>（torsion-free）といい、<InlineMath math="T(M) = M" /> のとき<b>ねじれ加群</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 11.3-1 (<InlineMath math="\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}" /> のねじれ部分加群)</span>}>
                <p><InlineMath math="M = \mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}" /> の元 <InlineMath math="(a, \bar{b})" /> について、<InlineMath math="n(a, \bar{b}) = 0" />（<InlineMath math="n \neq 0" />）なら <InlineMath math="na = 0" /> より <InlineMath math="a = 0" /> である。逆に <InlineMath math="6(0, \bar{b}) = 0" /> である。よって <InlineMath math="T(M) = 0 \oplus \mathbb{Z}/6\mathbb{Z}" /> であり、<InlineMath math="M/T(M) \cong \mathbb{Z}" /> はねじれがない。<InlineMath math="\mathbb{Z}" />、<InlineMath math="\mathbb{Q}" /> はねじれのない <InlineMath math="\mathbb{Z}" />-加群、有限アーベル群はねじれ加群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                それでは構造定理を述べます。存在はスミス標準形から直ちに従い、一意性は後で述べる素因子版から導きます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.3-1 (構造定理（単因子版）)">
                <p>PID <InlineMath math="R" /> 上の有限生成加群 <InlineMath math="M" /> は</p>
                <BlockMath math="M \cong R^r \oplus R/(d_1) \oplus \cdots \oplus R/(d_k)" />
                <p>と分解される。ここで <InlineMath math="r \geq 0" /> であり、<InlineMath math="d_1, \ldots, d_k" /> は <InlineMath math="0" /> でも単元でもなく <InlineMath math="d_1 \mid d_2 \mid \cdots \mid d_k" /> を満たす。<InlineMath math="r" /> と <InlineMath math="d_1, \ldots, d_k" />（単元倍を除く）は <InlineMath math="M" /> から一意に定まり、<InlineMath math="r" /> を <InlineMath math="M" /> の<b>階数</b>、<InlineMath math="d_i" /> を <InlineMath math="M" /> の<b>単因子</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：PID はネーター環なので（Example 9.2-1）、Proposition 11.1-1 より <InlineMath math="M" /> は <InlineMath math="n \times m" /> の表示行列 <InlineMath math="A" /> をもつ。Theorem 11.2-1 と Proposition 11.1-2 より、<InlineMath math="A" /> をスミス標準形 <InlineMath math="S = \mathrm{diag}(\delta_1, \ldots, \delta_s, 0, \ldots)" /> に置き換えてよい。<InlineMath math="S" /> の列が生成する部分加群は <InlineMath math="\delta_1 R \oplus \cdots \oplus \delta_s R \oplus 0 \oplus \cdots \oplus 0" /> なので、成分ごとに剰余をとる写像に準同型定理を適用して</p>
                <BlockMath math="M \cong R/(\delta_1) \oplus \cdots \oplus R/(\delta_s) \oplus R^{n - s}" />
                <p>を得る。<InlineMath math="\delta_i" /> が単元なら <InlineMath math="R/(\delta_i) = 0" /> なので取り除き、残りを <InlineMath math="d_1, \ldots, d_k" />、<InlineMath math="r = n - s" /> とおけばよい。</p>
                <p className="mt-2">一意性：<InlineMath math="r" /> は <InlineMath math="M/T(M) \cong R^r" /> の階数として定まる（Corollary 11.3-1 の証明と Theorem 10.3-1）。単因子については、各 <InlineMath math="d_i" /> を Theorem 11.3-2 の存在の証明のように素元の冪に分解すると、<InlineMath math="M" /> の素因子の組が得られる。逆に <InlineMath math="d_1 \mid \cdots \mid d_k" /> という条件から、<InlineMath math="d_k" /> は各素元についての最大の冪の積、<InlineMath math="d_{k-1}" /> は残りのうち最大の冪の積、…と素因子から復元される（§11.3 の備考）。素因子の組は Theorem 11.3-2 により一意なので、単因子も一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                §11.1 の例に適用してみます。
            </p>

            <ContentBox type="example" title="Example 11.3-2 (関係で与えられた加群の決定)">
                <p>Example 11.1-1 の加群 <InlineMath math="M" /> は表示行列 <InlineMath math="\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}" /> をもち、そのスミス標準形は <InlineMath math="\mathrm{diag}(2, 4)" /> である（Example 11.2-1）。よって <InlineMath math="r = 0" />、単因子は <InlineMath math="2, 4" /> で</p>
                <BlockMath math="M \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}" />
                <p>である。<InlineMath math="M" /> は位数 <InlineMath math="8 = |\det A|" /> の有限アーベル群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                構造定理から、ねじれのない加群について次のことが分かります。ベクトル空間との違いを考えると、これは PID 特有の現象です。
            </p>

            <ContentBox type="corollary" title="Corollary 11.3-1 (ねじれのない加群は自由)">
                <p>PID 上の有限生成加群 <InlineMath math="M" /> について、<InlineMath math="M \cong T(M) \oplus R^r" /> であり、<InlineMath math="T(M) \cong R/(d_1) \oplus \cdots \oplus R/(d_k)" /> である。特に、有限生成でねじれのない加群は自由加群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>同型は和、スカラー倍、<InlineMath math="0" /> を保つので、ねじれ部分加群をねじれ部分加群に写す。よって Theorem 11.3-1 の右辺 <InlineMath math="N = R^r \oplus L" />（<InlineMath math="\displaystyle L = \bigoplus_i R/(d_i)" />）で考えればよい。<InlineMath math="d_k L = 0" />、<InlineMath math="d_k \neq 0" /> なので <InlineMath math="L \subset T(N)" /> である。<InlineMath math="(v, y) \in T(N)" /> とし、<InlineMath math="s(v, y) = 0" />（<InlineMath math="s \neq 0" />）とすると、<InlineMath math="sv = 0" /> であり、<InlineMath math="R" /> は整域なので <InlineMath math="v" /> の各成分は <InlineMath math="0" />、すなわち <InlineMath math="v = 0" /> である。よって <InlineMath math="T(N) = 0 \oplus L" /> で、<InlineMath math="N = R^r \oplus T(N)" />、<InlineMath math="N/T(N) \cong R^r" /> である。ねじれがなければ <InlineMath math="L = 0" /> なので <InlineMath math="M \cong R^r" /> は自由である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素因子版</h2>

            <p className="leading-relaxed">
                単因子 <InlineMath math="d_i" /> をさらに素元の冪に分解すると、より細かい分解が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 11.3-2 (構造定理（素因子版）)">
                <p>PID <InlineMath math="R" /> 上の有限生成加群 <InlineMath math="M" /> は</p>
                <BlockMath math="M \cong R^r \oplus R/(p_1^{e_1}) \oplus \cdots \oplus R/(p_t^{e_t})" />
                <p>と分解される。ここで <InlineMath math="p_i" /> は素元（相異なるとは限らない）、<InlineMath math="e_i \geq 1" /> である。<InlineMath math="r" /> と <InlineMath math="p_1^{e_1}, \ldots, p_t^{e_t}" /> は、並べ替えと単元倍を除いて一意に定まる。<InlineMath math="p_i^{e_i}" /> を <InlineMath math="M" /> の<b>素因子</b>（elementary divisor、単純因子）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在：Theorem 11.3-1 の各 <InlineMath math="d" /> を <InlineMath math="d = u q_1^{a_1} \cdots q_s^{a_s}" />（<InlineMath math="u" /> は単元、<InlineMath math="q_j" /> は互いに同伴でない素元）と分解する。<InlineMath math="j \neq j'" /> なら <InlineMath math="q_j^{a_j}" /> と <InlineMath math="q_{j'}^{a_{j'}}" /> の最大公約数は <InlineMath math="1" /> なので、ベズーの等式より <InlineMath math="(q_j^{a_j}) + (q_{j'}^{a_{j'}}) = R" /> である。中国剰余定理（Theorem 2.6-2）より環の同型 <InlineMath math="\displaystyle R/(d) \cong \bigoplus_j R/(q_j^{a_j})" /> があり、これは <InlineMath math="R" />-加群の同型でもある。</p>
                <p className="mt-2">一意性：<InlineMath math="r" /> の一意性は Theorem 11.3-1 の証明で述べた。ねじれ部分 <InlineMath math="\displaystyle T = \bigoplus_i R/(p_i^{e_i})" /> について、素元 <InlineMath math="p" /> を固定し、<InlineMath math="k = R/(p)" />（体、Corollary 6.3-1）とおく。<InlineMath math="p^j T/p^{j+1} T" /> には <InlineMath math="p" /> が <InlineMath math="0" /> として作用するので <InlineMath math="k" />-ベクトル空間になる。直和の各成分 <InlineMath math="N = R/(q^e)" /> ごとに計算する。</p>
                <p className="mt-2">(a) <InlineMath math="q" /> が <InlineMath math="p" /> と同伴でないとき、<InlineMath math="\gcd(p, q^e) = 1" /> なので <InlineMath math="ap + bq^e = 1" /> と書け、<InlineMath math="p" /> は <InlineMath math="N" /> 上で全単射に作用する（逆写像は <InlineMath math="a" /> 倍）。よって <InlineMath math="p^j N = N" /> で、<InlineMath math="p^j N/p^{j+1} N = 0" /> である。</p>
                <p className="mt-2">(b) <InlineMath math="q = p" /> のとき、<InlineMath math="j < e" /> なら <InlineMath math="p^j N = (p^j)/(p^e)" /> であり、第三同型定理と <InlineMath math="r \mapsto rp^j" /> から</p>
                <BlockMath math="p^j N / p^{j+1} N \cong (p^j)/(p^{j+1}) \cong R/(p) = k" />
                <p>である。<InlineMath math="j \geq e" /> なら <InlineMath math="p^j N = 0" /> である。</p>
                <p className="mt-2">直和の <InlineMath math="p^j" /> 倍は各成分の <InlineMath math="p^j" /> 倍の直和なので</p>
                <BlockMath math="\dim_k p^j T/p^{j+1} T = \#\{\, i \mid p_i \sim p,\ e_i > j \,\}" />
                <p>である。左辺は <InlineMath math="M" /> の同型類だけで決まる（同型は <InlineMath math="T" /> と <InlineMath math="p^j T" /> を保つ）ので、<InlineMath math="j = 0, 1, \ldots" /> での差をとると、<InlineMath math="p_i \sim p" /> かつ <InlineMath math="e_i = j" /> となる <InlineMath math="i" /> の個数が <InlineMath math="M" /> から定まる。<InlineMath math="p" /> は任意なので、素因子の組は一意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的なアーベル群で、素因子と単因子を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 11.3-3 (<InlineMath math="\mathbb{Z}/12\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z}" /> の素因子と単因子)</span>}>
                <p><InlineMath math="12 = 4 \cdot 3" />、<InlineMath math="18 = 2 \cdot 9" /> なので、中国剰余定理より</p>
                <BlockMath math="\begin{aligned} M &= \mathbb{Z}/12\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z} \\ &\cong \mathbb{Z}/4 \oplus \mathbb{Z}/3 \oplus \mathbb{Z}/2 \oplus \mathbb{Z}/9 \end{aligned}" />
                <p>（<InlineMath math="\mathbb{Z}/n" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> の略記）であり、素因子は <InlineMath math="2, 4, 3, 9" /> である。単因子を求めるには、各素数の最大の冪を掛けて <InlineMath math="d_2 = 4 \cdot 9 = 36" />、残りを掛けて <InlineMath math="d_1 = 2 \cdot 3 = 6" /> とする。よって</p>
                <BlockMath math="M \cong \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/36\mathbb{Z}" />
                <p>であり、<InlineMath math="6 \mid 36" /> を満たす。位数は <InlineMath math="12 \cdot 18 = 216 = 6 \cdot 36" /> で一致する。<InlineMath math="12 \nmid 18" /> なので、元の表示 <InlineMath math="\mathbb{Z}/12 \oplus \mathbb{Z}/18" /> は単因子による表示ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                2 つの表示は、次の手順で互いに変換できます。
            </p>

            <ContentBox type="remark" title="単因子と素因子の相互変換">
                <p>単因子 <InlineMath math="d_1 \mid \cdots \mid d_k" /> から素因子を得るには、各 <InlineMath math="d_i" /> を素元の冪に分解して全部集めます。逆に素因子から単因子を得るには、素元 <InlineMath math="p" /> ごとに冪を大きい順に並べた表を作り、各列の最大の冪を掛けたものを <InlineMath math="d_k" />、次に大きい冪を掛けたものを <InlineMath math="d_{k-1}" />、…とします（足りない箇所は <InlineMath math="p^0 = 1" /> とみなします）。<InlineMath math="d_1 \mid \cdots \mid d_k" /> という条件のもとでは、この方法でしか単因子は作れないので、単因子と素因子は互いに一方から他方が決まります。単因子は個数が少なく、素因子は素元ごとの構造が見やすいという利点があります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§11.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PID 上の有限生成加群は <InlineMath math="R^r \oplus R/(d_1) \oplus \cdots \oplus R/(d_k)" />（<InlineMath math="d_1 \mid \cdots \mid d_k" />）と一意に分解される（単因子版）。</li>
                    <li>素元の冪を用いて <InlineMath math="\displaystyle R^r \oplus \bigoplus_i R/(p_i^{e_i})" /> とも一意に分解される（素因子版）。一意性は <InlineMath math="p^j T/p^{j+1} T" /> の次元で示す。</li>
                    <li><InlineMath math="M \cong T(M) \oplus R^r" /> であり、有限生成でねじれのない加群は自由である。</li>
                    <li>単因子と素因子は、素元ごとの冪を並べ替えることで相互に変換できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
