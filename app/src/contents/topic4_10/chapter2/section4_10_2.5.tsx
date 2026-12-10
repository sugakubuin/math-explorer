import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfWhitneyTheorems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまでに、コンパクトな多様体が <InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込めること、埋め込まれた多様体には管状近傍があること、連続写像は滑らかな写像で近似できることを示しました。本節では、これらの帰結をまとめます。多様体を、ユークリッド空間の部分多様体として扱うことで、接束の補束、リーマン計量、滑らかな関数の存在などが、具体的に得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">接束と法束</h2>

            <p className="leading-relaxed">埋め込みによって、多様体の接束は、自明束の部分束になります。その直交補空間が法束で、両者の直和は自明束になります。</p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (接束の補束)">
                <p><InlineMath math="M" /> をコンパクトな <InlineMath math="n" /> 次元多様体とする。ある <InlineMath math="N" /> と、階数 <InlineMath math="N - n" /> のベクトル束 <InlineMath math="\nu" /> が存在して、次が成り立つ。</p>
                <BlockMath math="TM \oplus \nu \cong M \times \mathbb{R}^N" />
                <p>特に、<InlineMath math="N = 2n + 1" /> ととれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 により、埋め込み <InlineMath math="M \subset \mathbb{R}^{2n+1}" /> をとる。<InlineMath math="\nu" /> をこの埋め込みの法束とすると、Lemma 2.3-1 より、<InlineMath math="TM \oplus \nu" /> は <InlineMath math="M \times \mathbb{R}^{2n+1}" /> と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の接束で、この命題を確かめます。</p>

            <ContentBox type="example" title="Example 2.5-1 (球面の接束)">
                <p><InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> の法束は、各点 <InlineMath math="x" /> で <InlineMath math="\mathbb{R}x" /> であり、<InlineMath math="(x, tx) \mapsto (x, t)" /> によって、自明な直線束 <InlineMath math="S^n \times \mathbb{R}" /> と同型である。したがって、<InlineMath math="TS^n \oplus \varepsilon^1 \cong \varepsilon^{n+1}" /> である（<InlineMath math="\varepsilon^k" /> は階数 <InlineMath math="k" /> の自明束）。<InlineMath math="TS^n" /> 自身は、<InlineMath math="n" /> が偶数のとき自明でない（4-9 代数的トポロジー の Theorem 4.3-1、毛玉の定理）が、<InlineMath math="1" /> 次元の自明束を足すと自明になる。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質を使うと、ベクトル束の構造が、ユークリッド空間の幾何から取り出せます。</p>

            <ContentBox type="proposition" title="Proposition 2.5-2 (リーマン計量の存在)">
                <p>コンパクトな多様体 <InlineMath math="M" /> は、リーマン計量をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>埋め込み <InlineMath math="M \subset \mathbb{R}^N" /> をとり、各点 <InlineMath math="x" /> の接空間 <InlineMath math="T_xM \subset \mathbb{R}^N" /> に、ユークリッド内積を制限する。この内積は <InlineMath math="x" /> について滑らかに変化し、正定値である。したがって、リーマン計量である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">誘導計量の例として、トーラスを考えます。</p>

            <ContentBox type="example" title="Example 2.5-2 (トーラスの誘導計量)">
                <p><InlineMath math="T^2 \subset \mathbb{R}^4" /> を <InlineMath math="(\theta, \varphi) \mapsto (\cos\theta, \sin\theta, \cos\varphi, \sin\varphi)" /> で埋め込むと、誘導計量は、<InlineMath math="d\theta^2 + d\varphi^2" /> となり、平坦な計量である。<InlineMath math="\mathbb{R}^3" /> に標準的に埋め込んだトーラスの誘導計量は、同じトーラスの別の計量（曲率が一定でない）で、埋め込み方に応じて異なる計量が得られる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数の存在と近似</h2>

            <p className="leading-relaxed">埋め込みと近似定理を組み合わせると、多様体上に、豊富な滑らかな関数が存在することがわかります。</p>

            <ContentBox type="proposition" title="Proposition 2.5-3 (点を分離する関数)">
                <p><InlineMath math="M" /> をコンパクトな多様体とする。ある <InlineMath math="N" /> と、滑らかな関数 <InlineMath math="f_1, \dots, f_N : M \to \mathbb{R}" /> で、写像 <InlineMath math="(f_1, \dots, f_N) : M \to \mathbb{R}^N" /> が埋め込みになるものが存在する。特に、異なる2点は、ある <InlineMath math="f_i" /> によって分離される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>埋め込み <InlineMath math="\iota : M \to \mathbb{R}^N" /> の成分を <InlineMath math="f_i" /> とすればよい。異なる2点 <InlineMath math="p \ne q" /> について、<InlineMath math="\iota(p) \ne \iota(q)" /> なので、ある <InlineMath math="i" /> で <InlineMath math="f_i(p) \ne f_i(q)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周の座標関数で、点の分離を確かめます。</p>

            <ContentBox type="example" title="Example 2.5-3 (円周の座標関数)">
                <p><InlineMath math="S^1" /> の座標関数 <InlineMath math="f_1 = \cos\theta" />、<InlineMath math="f_2 = \sin\theta" /> は、単独では点を分離しない（<InlineMath math="\theta" /> と <InlineMath math="\pi - \theta" /> で <InlineMath math="f_2" /> が等しく、<InlineMath math="\theta" /> と <InlineMath math="-\theta" /> で <InlineMath math="f_1" /> が等しい）。しかし、2つを合わせると、<InlineMath math="(f_1, f_2)" /> は <InlineMath math="S^1 \subset \mathbb{R}^2" /> の埋め込みで、点を分離する。</p>
            </ContentBox>

            <p className="leading-relaxed">近似定理から、関数や写像について、連続の世界で成り立つ性質を、滑らかな世界へ持ち込めます。たとえば、次の事実は、写像の連続性だけから、滑らかな構造を取り出す際の基本です。</p>

            <ContentBox type="corollary" title="Corollary 2.5-1 (連続な切断の近似)">
                <p><InlineMath math="E \to M" /> を、コンパクトな多様体 <InlineMath math="M" /> 上の滑らかなベクトル束とする。連続な切断 <InlineMath math="s" /> と、<InlineMath math="\varepsilon > 0" /> に対し、滑らかな切断 <InlineMath math="s'" /> で、各点で <InlineMath math="|s'(x) - s(x)| < \varepsilon" /> を満たすものが存在する（ただし <InlineMath math="E" /> には、<InlineMath math="E \oplus E' \cong M \times \mathbb{R}^K" /> から定まる計量を入れる）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E \oplus E' \cong M \times \mathbb{R}^K" /> とし、<InlineMath math="E" /> を自明束の部分束とみて、<InlineMath math="s" /> を連続写像 <InlineMath math="M \to \mathbb{R}^K" /> とみなす。Lemma 2.4-1 により、滑らかな <InlineMath math="g : M \to \mathbb{R}^K" /> で <InlineMath math="|g - s| < \varepsilon" /> となるものをとり、各点 <InlineMath math="x" /> で <InlineMath math="E_x" /> への直交射影 <InlineMath math="P_x" /> を施して、<InlineMath math="s' = Pg" /> とする。<InlineMath math="P_x" /> は <InlineMath math="x" /> について滑らかで、射影はノルムを増やさず、<InlineMath math="Ps = s" /> なので、<InlineMath math="|s' - s| = |P(g - s)| \le |g - s| < \varepsilon" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面上のベクトル場に、この系を適用します。</p>

            <ContentBox type="example" title="Example 2.5-4 (接ベクトル場の近似)">
                <p><InlineMath math="S^2" /> 上の連続なベクトル場は、滑らかなベクトル場で、いくらでもよく近似できる（Corollary 2.5-1）。近似される側が零点をもたない連続なベクトル場ならば、十分よい近似も零点をもたないので、毛玉の定理（4-9 代数的トポロジー の Theorem 4.3-1）により、<InlineMath math="S^2" /> 上の連続なベクトル場は、必ず零点をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、埋め込み定理の応用範囲を確認します。</p>

            <ContentBox type="remark" title="埋め込み定理の応用と一般化">
                <p>埋め込み定理は、多様体を抽象的な定義からユークリッド空間の部分集合へ移すことで、微分幾何、微分トポロジーの様々な議論を単純にします。ここで示したのは、コンパクトな場合です。コンパクトでない多様体も、第2可算ならば <InlineMath math="\mathbb{R}^{2n+1}" /> の閉部分多様体として埋め込めますが、証明には、可算個の局所的な埋め込みをつなぐ議論が必要です。また、本節の結果は、あくまで存在を述べるもので、具体的な埋め込みは、多様体ごとに別の構成が必要です。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>埋め込み <InlineMath math="M \subset \mathbb{R}^{2n+1}" /> により、<InlineMath math="TM \oplus \nu" /> は自明束になる。</li>
                    <li>コンパクトな多様体は、埋め込みからリーマン計量（誘導計量）をもつ。</li>
                    <li>点を分離する有限個の滑らかな関数があり、連続な切断は滑らかな切断で近似できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
