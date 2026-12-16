import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HopfRinow() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">測地線は、時間をかけて進むと多様体の「端」に達してしまうことがあります。たとえば、平面から原点を除くと、原点へ向かう直線は有限の時間で行き場を失います。多様体に端がないという性質を、測地線で表したものが測地的完備性です。ホップ＝リノウの定理は、これがリーマン距離についての完備性と同値であり、完備なら任意の2点が最短測地線で結ばれることを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地的完備性</h2>
            <p className="leading-relaxed">まず、完備性の定義を述べます。以下、<InlineMath math="M" /> は連結なリーマン多様体とします。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (測地的完備)">
                <p>すべての測地線 <InlineMath math="\gamma_v" /> が <InlineMath math="\mathbb{R}" /> 全体で定義されるとき、すなわちすべての <InlineMath math="p \in M" /> で <InlineMath math="\exp_p" /> が <InlineMath math="T_pM" /> 全体で定義されるとき、<InlineMath math="M" /> は<b>測地的完備（geodesically complete）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (完備な例と完備でない例)">
                <p><InlineMath math="\mathbb{R}^n" /> と <InlineMath math="S^n" /> は測地的完備である（Example 3.3-1、Example 3.3-2）。平面から原点を除いた <InlineMath math="\mathbb{R}^2\setminus\{0\}" /> は、点 <InlineMath math="(1,0)" /> から出る測地線 <InlineMath math="t \mapsto (1-t,0)" /> が <InlineMath math="t = 1" /> で原点に達して、それ以上延ばせないので、完備でない（Example 3.1-4）。同様に、単位開円板 <InlineMath math="D = \{|x| < 1\}" /> に <InlineMath math="\mathbb{R}^2" /> の計量を入れたものも、直線が有限時間で境界に達するので完備でない。</p>
            </ContentBox>
            <p className="leading-relaxed">次の補題は、完備性を使って最短測地線を構成する、ホップ＝リノウの定理の核心部分です。指数写像が1点で全体で定義されていれば、その点から任意の点へ最短測地線があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップ＝リノウの定理</h2>

            <ContentBox type="lemma" title="Lemma 3.4-1 (最短測地線の存在)">
                <p><InlineMath math="p \in M" /> で <InlineMath math="\exp_p" /> が <InlineMath math="T_pM" /> 全体で定義されているとする。このとき、任意の <InlineMath math="q \in M" /> に対し、<InlineMath math="v \in T_pM" /> で <InlineMath math="|v| = d(p,q)" /> かつ <InlineMath math="\exp_p(v) = q" /> となるものが存在する。すなわち、<InlineMath math="p" /> から <InlineMath math="q" /> への最短測地線がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r = d(p,q) > 0" /> とする。<InlineMath math="\delta \in (0,r)" /> を、<InlineMath math="B_\delta(p)" /> が測地球になるようにとる。測地球面 <InlineMath math="S_\delta(p)" /> はコンパクト（球面 <InlineMath math="S^{n-1}" /> の連続像）なので、連続関数 <InlineMath math="x \mapsto d(x,q)" /> は、そこで最小値を <InlineMath math="x_0" /> でとる。<InlineMath math="p" /> から <InlineMath math="q" /> への曲線は <InlineMath math="S_\delta(p)" /> のある点 <InlineMath math="x" /> を通り、<InlineMath math="p" /> から <InlineMath math="x" /> までの長さは Theorem 3.3-2 より <InlineMath math="\delta" /> 以上である。よって長さは <InlineMath math="\delta + d(x,q) \ge \delta + d(x_0,q)" /> 以上である。三角不等式 <InlineMath math="d(p,q) \le \delta + d(x_0,q)" /> と合わせて、次を得る。</p>
                <BlockMath math="d(p,q) = \delta + d(x_0,q)" />
                <p><InlineMath math="x_0 = \exp_p(\delta v)" />（<InlineMath math="|v| = 1" />）とし、<InlineMath math="\gamma(t) = \exp_p(tv)" /> とおく。<InlineMath math="\exp_p" /> が全体で定義されているので、<InlineMath math="\gamma" /> はすべての <InlineMath math="t \ge 0" /> で定義される。次の集合を考える。</p>
                <BlockMath math="A = \{\,t \in [\delta,r] : d(\gamma(t),q) = r - t\,\}" />
                <p><InlineMath math="\delta \in A" /> で、<InlineMath math="A" /> は閉集合である。<InlineMath math="t_0 \in A" />、<InlineMath math="t_0 < r" /> とする。<InlineMath math="\delta' > 0" /> を小さくとり、<InlineMath math="\gamma(t_0)" /> を中心とする測地球が定義できて、<InlineMath math="\delta' < r - t_0" /> であるようにする。上と同じ議論を <InlineMath math="\gamma(t_0)" /> に適用すると、測地球面 <InlineMath math="S_{\delta'}(\gamma(t_0))" /> に点 <InlineMath math="x'" /> があって <InlineMath math="d(\gamma(t_0),q) = \delta' + d(x',q)" /> となる。すなわち <InlineMath math="d(x',q) = r - t_0 - \delta'" /> である。したがって</p>
                <BlockMath math="d(p,x') \ge d(p,q) - d(x',q) = t_0 + \delta'" />
                <p>である。一方、<InlineMath math="\gamma|_{[0,t_0]}" /> に、<InlineMath math="\gamma(t_0)" /> から <InlineMath math="x'" /> への動径方向の測地線をつなぐと、<InlineMath math="p" /> から <InlineMath math="x'" /> への曲線で、長さが <InlineMath math="t_0 + \delta'" /> のものが得られる。これは最短なので、Theorem 3.2-2 より、つなぎ目で折れ曲がらない測地線である。測地線の一意性（Theorem 3.1-1）より、これは <InlineMath math="\gamma" /> であり、<InlineMath math="x' = \gamma(t_0+\delta')" /> である。よって <InlineMath math="d(\gamma(t_0+\delta'),q) = r - t_0 - \delta'" />、すなわち <InlineMath math="t_0 + \delta' \in A" /> である。</p>
                <p>以上より、<InlineMath math="t^* = \max A" /> は、<InlineMath math="t^* < r" /> を満たすことができない。したがって <InlineMath math="r \in A" />、すなわち <InlineMath math="d(\gamma(r),q) = 0" /> で、<InlineMath math="q = \gamma(r) = \exp_p(rv)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使って、ホップ＝リノウの定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (ホップ＝リノウの定理)">
                <p>連結なリーマン多様体 <InlineMath math="M" /> について、次の条件は同値である。</p>
                <p>(a) <InlineMath math="(M,d)" /> は距離空間として完備である。</p>
                <p>(b) <InlineMath math="M" /> の有界な閉集合は、コンパクトである。</p>
                <p>(c) ある点 <InlineMath math="p \in M" /> で、<InlineMath math="\exp_p" /> は <InlineMath math="T_pM" /> 全体で定義される。</p>
                <p>(d) <InlineMath math="M" /> は測地的完備である。</p>
                <p>これらが成り立つとき、任意の2点は最短測地線で結ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(d) \Rightarrow (c)" /> は明らかである。</p>
                <p><InlineMath math="(c) \Rightarrow (b)" />：<InlineMath math="K" /> を有界な閉集合とし、<InlineMath math="K \subset \{d(p,x) \le R\}" /> となる <InlineMath math="R" /> をとる。Lemma 3.4-1 より、<InlineMath math="d(p,x) \le R" /> の点は <InlineMath math="\exp_p(v)" />（<InlineMath math="|v| \le R" />）と書けるので、<InlineMath math="K" /> は、コンパクト集合 <InlineMath math="\exp_p(\{|v| \le R\})" /> の閉部分集合である。よって <InlineMath math="K" /> はコンパクトである。</p>
                <p><InlineMath math="(b) \Rightarrow (a)" />：コーシー列は有界なので、コンパクトな閉球に含まれる。収束する部分列があるので、コーシー列自身も収束する。</p>
                <p><InlineMath math="(a) \Rightarrow (d)" />：単位速さの測地線 <InlineMath math="\gamma : [0,b) \to M" /> が、<InlineMath math="b < \infty" /> で延長できないと仮定する。<InlineMath math="d(\gamma(s),\gamma(t)) \le |s - t|" /> なので、<InlineMath math="t \to b" /> のとき <InlineMath math="\gamma(t)" /> はコーシー列で、<InlineMath math="q \in M" /> に収束する。Theorem 3.1-1 より、測地流の定義域は開集合で <InlineMath math="TM" /> の零切断を含む。<InlineMath math="q" /> のコンパクトな近傍 <InlineMath math="U" /> 上の単位ベクトル全体は、コンパクトなので、ある <InlineMath math="\varepsilon > 0" /> があって、<InlineMath math="x \in U" /> を始点とする任意の単位速さの測地線は、<InlineMath math="(-\varepsilon,\varepsilon)" /> で定義される。<InlineMath math="b - t_1 < \varepsilon" /> かつ <InlineMath math="\gamma(t_1) \in U" /> となる <InlineMath math="t_1" /> をとると、<InlineMath math="\gamma" /> は <InlineMath math="t_1 + \varepsilon > b" /> まで延長でき、矛盾する。</p>
                <p>最後の主張は、(d) と Lemma 3.4-1 から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ホップ＝リノウの定理の使用を見ます。</p>

            <ContentBox type="example" title="Example 3.4-2 (ホップ＝リノウの定理の使用)">
                <p><InlineMath math="\mathbb{R}^2\setminus\{0\}" /> では、点 <InlineMath math="(1,0)" /> と <InlineMath math="(-1,0)" /> を結ぶ最短曲線がない。実際、距離は <InlineMath math="2" /> に等しいが、長さ <InlineMath math="2" /> の曲線は線分に限られ、それは原点を通る。この例では、条件 (a)〜(d) はすべて成り立たない。一方、<InlineMath math="S^2" /> は、コンパクトなので条件 (b) を満たし、任意の2点を最短測地線（大円の短いほうの弧）で結べる。</p>
            </ContentBox>
            <p className="leading-relaxed">ホップ＝リノウの定理の帰結として、よく使う十分条件を2つ挙げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完備性の帰結と例</h2>

            <ContentBox type="corollary" title="Corollary 3.4-1 (コンパクト多様体は完備)">
                <p><InlineMath math="M" /> がコンパクトなら、<InlineMath math="M" /> は測地的完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> 自身が有界な閉集合で、コンパクトなので、Theorem 3.4-1 の条件 (b) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、閉部分多様体の完備性を述べます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (閉部分多様体の完備性)">
                <p><InlineMath math="(M,g)" /> が完備で、<InlineMath math="N \subset M" /> が閉部分集合である埋め込まれた部分多様体ならば、誘導計量について <InlineMath math="N" /> は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N" /> が連結の場合を考える（そうでなければ各連結成分に適用する）。<InlineMath math="N" /> の曲線の長さは <InlineMath math="M" /> での長さと同じなので、<InlineMath math="d_N \ge d_M|_N" /> である。<InlineMath math="(x_k)" /> を <InlineMath math="(N,d_N)" /> のコーシー列とすると、<InlineMath math="d_M" /> でもコーシー列で、<InlineMath math="M" /> の完備性から <InlineMath math="x \in M" /> に収束する。<InlineMath math="N" /> は閉集合なので <InlineMath math="x \in N" /> である。<InlineMath math="N" /> は埋め込みなので、<InlineMath math="N" /> の位相は部分空間位相で、Theorem 1.2-1 より <InlineMath math="d_N" /> が定める位相に等しい。したがって <InlineMath math="x_k \to x" /> は <InlineMath math="d_N" /> でも成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ユークリッド空間内の閉曲面を見ます。</p>

            <ContentBox type="example" title="Example 3.4-3 (ユークリッド空間内の閉曲面)">
                <p><InlineMath math="\mathbb{R}^3" /> は完備なので、閉集合である埋め込まれた曲面は、誘導計量について完備である。たとえば、単位球面 <InlineMath math="S^2" />、双曲面 <InlineMath math="\{x^2 + y^2 - z^2 = -1,\ z > 0\}" />、懸垂面（けんすいめん、カテノイド）がそうである。一方、<InlineMath math="\{x^2 + y^2 < 1,\ z = 0\}" /> は閉集合でないので、完備でない。</p>
            </ContentBox>
            <p className="leading-relaxed">完備性と最短測地線について、注意しておきます。</p>

            <ContentBox type="remark" title="最短測地線は一意とは限らない">
                <p>完備な多様体の2点を結ぶ最短測地線は、存在しますが、一意とは限りません。<InlineMath math="S^2" /> の北極と南極は、無数の子午線で結ばれ、そのどれも最短です。円柱 <InlineMath math="S^1 \times \mathbb{R}" /> でも、円周の反対側にある2点を結ぶ最短測地線は2本あります。また、「完備性は計量に依存する」ことにも注意してください。<InlineMath math="\mathbb{R}^2" /> と単位開円板は微分同相ですが、ユークリッド計量では前者だけが完備です。さらに、同じ多様体 <InlineMath math="D" /> に、境界で発散する計量（たとえば後に扱う双曲計量）を入れると、完備にできます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての測地線が <InlineMath math="\mathbb{R}" /> 全体で定義されるとき、測地的完備という（Definition 3.4-1）。</li>
                    <li>1点で指数写像が全体で定義されれば、その点から任意の点へ最短測地線がある（Lemma 3.4-1）。</li>
                    <li>ホップ＝リノウの定理：距離空間としての完備性、有界閉集合のコンパクト性、測地的完備性は同値である（Theorem 3.4-1）。</li>
                    <li>コンパクト多様体と、完備な多様体の閉部分多様体は完備である（Corollary 3.4-1、Proposition 3.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
