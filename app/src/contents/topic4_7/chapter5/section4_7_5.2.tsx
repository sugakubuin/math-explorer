import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BonnetMyersSynge() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">曲率が正であることは、測地線が互いに近づき合うことを意味し、空間は小さくまとまります。本節では、第2変分公式を使って、この直観を定理にします。リッチ曲率が正の定数以上なら、完備な多様体はコンパクトで、基本群は有限です（ボンネ＝マイヤーの定理）。さらに、正の断面曲率をもつ偶数次元の向き付け可能な閉多様体は、単連結です（シンジの定理）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ボンネ＝マイヤーの定理</h2>
            <p className="leading-relaxed">最短測地線の長さに上限があることを、Proposition 5.1-2 から導きます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ボンネ＝マイヤーの定理)">
                <p><InlineMath math="(M,g)" /> を、<InlineMath math="n \ge 2" /> 次元の完備で連結なリーマン多様体とし、定数 <InlineMath math="\kappa > 0" /> に対し、すべての単位ベクトル <InlineMath math="v" /> で次が成り立つとする。</p>
                <BlockMath math="\mathrm{Ric}(v,v) \ge (n-1)\,\kappa" />
                <p>このとき、<InlineMath math="M" /> の直径は <InlineMath math="\pi/\sqrt\kappa" /> 以下で、<InlineMath math="M" /> はコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の2点 <InlineMath math="p,q" /> を、最短測地線 <InlineMath math="\gamma : [0,L] \to M" />（単位速さ、<InlineMath math="L = d(p,q)" />）で結ぶ（Theorem 3.4-1）。<InlineMath math="L > \pi/\sqrt\kappa" /> と仮定する。<InlineMath math="\gamma'" /> に直交する平行な正規直交ベクトル場 <InlineMath math="E_1,\ldots,E_{n-1}" /> と、<InlineMath math="V_i = \sin(\pi t/L)\,E_i \in \mathcal{V}_0" /> をとる。Proposition 5.1-2 より、各 <InlineMath math="I(V_i,V_i) \ge 0" /> である。一方、<InlineMath math="V_i' = (\pi/L)\cos(\pi t/L)\,E_i" /> なので</p>
                <BlockMath math="\begin{aligned} &\sum_{i=1}^{n-1}I(V_i,V_i) \\ &\quad = \int_0^L\Bigl((n-1)\frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} \\ &\qquad\qquad - \sin^2\frac{\pi t}{L}\,\mathrm{Ric}(\gamma',\gamma')\Bigr)dt \end{aligned}" />
                <p>である（<InlineMath math="\displaystyle \sum_ig(R(E_i,\gamma')\gamma',E_i) = \mathrm{Ric}(\gamma',\gamma')" />）。<InlineMath math="\mathrm{Ric} \ge (n-1)\kappa" /> より、右辺は次の値以下である。</p>
                <BlockMath math="\begin{aligned} &(n-1)\int_0^L\Bigl(\frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} - \kappa\sin^2\frac{\pi t}{L}\Bigr)dt \\ &\quad = (n-1)\,\frac L2\Bigl(\frac{\pi^2}{L^2} - \kappa\Bigr) < 0 \end{aligned}" />
                <p>これは、各 <InlineMath math="I(V_i,V_i) \ge 0" /> に反する。よって <InlineMath math="d(p,q) \le \pi/\sqrt\kappa" /> で、直径は <InlineMath math="\pi/\sqrt\kappa" /> 以下である。<InlineMath math="M" /> は完備で有界なので、Theorem 3.4-1 により、コンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、定理の鋭さと条件の必要性を見ます。</p>

            <ContentBox type="example" title="Example 5.2-1 (定理の鋭さと条件の必要性)">
                <p>単位球面 <InlineMath math="S^n" /> は <InlineMath math="\mathrm{Ric} = (n-1)g" /> で、直径が <InlineMath math="\pi" /> なので、評価は最良である。一方、条件が「<InlineMath math="\mathrm{Ric} > 0" />」だけでは、結論は成り立たない。回転放物面 <InlineMath math="\{z = x^2+y^2\}" /> は、完備でガウス曲率が至るところ正であるが、コンパクトでない（曲率が無限遠で <InlineMath math="0" /> に近づく）。</p>
            </ContentBox>
            <p className="leading-relaxed">ボンネ＝マイヤーの定理から、基本群についての情報も得られます。そのために、完備性が被覆空間に遺伝することを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本群の有限性</h2>

            <ContentBox type="lemma" title="Lemma 5.2-1 (被覆空間の完備性)">
                <p><InlineMath math="\pi : \widetilde M \to M" /> が被覆写像で、<InlineMath math="\widetilde M" /> に <InlineMath math="\pi^*g" /> を入れる。<InlineMath math="(M,g)" /> が完備ならば、<InlineMath math="\widetilde M" /> も完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\pi" /> は局所等長写像なので、測地線を測地線に写す（Proposition 3.1-3）。<InlineMath math="\widetilde\gamma : (a,b) \to \widetilde M" /> を最大の測地線とすると、<InlineMath math="\pi\circ\widetilde\gamma" /> は <InlineMath math="M" /> の測地線で、<InlineMath math="M" /> の完備性により、<InlineMath math="\mathbb{R}" /> 上の測地線 <InlineMath math="c" /> に延長される。被覆写像の道の持ち上げ（<InlineMath math="c(0)" /> から <InlineMath math="\widetilde\gamma(0)" /> へ）は、局所等長写像による持ち上げで、<InlineMath math="\widetilde M" /> の測地線 <InlineMath math="\widetilde c : \mathbb{R} \to \widetilde M" /> である。初期条件が同じなので、測地線の一意性（Theorem 3.1-1）から、<InlineMath math="\widetilde c = \widetilde\gamma" /> が共通の区間で成り立ち、<InlineMath math="\widetilde\gamma" /> は <InlineMath math="\mathbb{R}" /> に延長できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを、普遍被覆に適用します。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (基本群の有限性)">
                <p>Theorem 5.2-1 の仮定をみたす多様体 <InlineMath math="M" /> の基本群 <InlineMath math="\pi_1(M)" /> は、有限群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>普遍被覆 <InlineMath math="\pi : \widetilde M \to M" /> に <InlineMath math="\pi^*g" /> を入れる。局所等長写像なので、曲率テンソルは保たれ（Proposition 4.2-1 の証明）、リッチ曲率の条件は <InlineMath math="\widetilde M" /> でも成り立つ。Lemma 5.2-1 より <InlineMath math="\widetilde M" /> は完備である。Theorem 5.2-1 より <InlineMath math="\widetilde M" /> はコンパクトである。1点 <InlineMath math="x \in M" /> のファイバー <InlineMath math="\pi^{-1}(x)" /> は、<InlineMath math="\widetilde M" /> の離散的な閉集合なので、コンパクトより有限集合である。ファイバーの元の個数は <InlineMath math="|\pi_1(M)|" /> に等しいので、<InlineMath math="\pi_1(M)" /> は有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、射影空間と基本群を見ます。</p>

            <ContentBox type="example" title="Example 5.2-2 (射影空間と基本群)">
                <p>実射影空間 <InlineMath math="\mathbb{R}P^n = S^n/\{\pm1\}" /> は、<InlineMath math="S^n" /> の等長変換 <InlineMath math="-1" /> による商で、<InlineMath math="\mathrm{Ric} = (n-1)g" /> の完備な多様体である。基本群は <InlineMath math="\mathbb{Z}/2" /> で有限であり、Corollary 5.2-1 と一致する。一方、トーラス <InlineMath math="T^n" /> の基本群 <InlineMath math="\mathbb{Z}^n" /> は無限なので、<InlineMath math="T^n" /> には <InlineMath math="\mathrm{Ric} \ge (n-1)\kappa > 0" /> となる完備計量が存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シンジの定理</h2>
            <p className="leading-relaxed">断面曲率が正のとき、偶数次元の閉多様体について、さらに強い結論が得られます。証明には、各自由ホモトピー類に、長さ最小の閉測地線があることを使います。この事実は証明の概略を与えます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-2 (閉測地線の存在)">
                <p>コンパクトなリーマン多様体で、自明でない自由ホモトピー類は、その類の閉曲線のうち長さが最小のものを、閉測地線として含む。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（概略）類の閉曲線の長さの下限を <InlineMath math="\ell > 0" /> とする。<InlineMath math="M" /> がコンパクトなので、一様な <InlineMath math="\delta > 0" /> があり、距離 <InlineMath math="\delta" /> 未満の2点は、一意の最短測地線で結ばれ、それは端点に連続に依存する。長さが <InlineMath math="\ell + 1" /> 以下の曲線を、<InlineMath math="N" /> 個の頂点をもつ折れ線測地線で置き換えれば、長さは増えず、類も変わらない。頂点の組は、コンパクトな <InlineMath math="M^N" /> にあるので、下限に収束する列から、収束する部分列がとれ、その極限は、同じ類の、長さ <InlineMath math="\ell" /> の閉曲線である（近い閉曲線は同じ類に属する）。最小の曲線に角（頂点での折れ）があれば、角の近くで曲線を短くでき、また始点を滑らせても結果は同じなので、極限は、始点でも折れない閉測地線である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、シンジの定理を述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (シンジの定理)">
                <p><InlineMath math="M" /> を、偶数次元の、コンパクトで向き付け可能な連結リーマン多様体で、すべての断面曲率が正であるものとする。このとき <InlineMath math="M" /> は単連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M" /> が単連結でないとして矛盾を導く。自明でない自由ホモトピー類をとり、Lemma 5.2-2 の長さ最小の閉測地線 <InlineMath math="\gamma : [0,L] \to M" />（単位速さ）を得る。</p>
                <p><InlineMath math="P : T_{\gamma(0)}M \to T_{\gamma(0)}M" /> を、<InlineMath math="\gamma" /> に沿う1周の平行移動とする。<InlineMath math="P" /> は内積を保ち、<InlineMath math="M" /> が向き付け可能なので <InlineMath math="\det P = 1" /> である。<InlineMath math="\gamma'" /> は平行なので、<InlineMath math="P\gamma'(0) = \gamma'(0)" /> で、<InlineMath math="P" /> は、直交補空間 <InlineMath math="N = \gamma'(0)^\perp" /> を保つ。<InlineMath math="\dim N = n-1" /> は奇数で、<InlineMath math="P|_N \in SO(N)" /> である。奇数次元の回転は、固有値 <InlineMath math="1" /> をもつ（固有値は、<InlineMath math="\pm1" /> と共役な複素数の対で、積が <InlineMath math="1" /> なので、実数の固有値の個数は奇数で、その中に <InlineMath math="1" /> がある）。よって、<InlineMath math="Pv = v" /> となる単位ベクトル <InlineMath math="v \in N" /> が存在する。</p>
                <p><InlineMath math="v" /> を <InlineMath math="\gamma" /> に沿って平行移動すると、閉じた平行なベクトル場 <InlineMath math="V" />（<InlineMath math="V' = 0" />、<InlineMath math="|V| = 1" />、<InlineMath math="V \perp \gamma'" />）が得られる。変分 <InlineMath math="H(s,t) = \exp_{\gamma(t)}(sV(t))" /> は、閉曲線の族で、<InlineMath math="\gamma" /> と自由ホモトピックである。閉曲線なので、Theorem 5.1-1 の証明の境界項は打ち消し合い、各 <InlineMath math="s" /> で <InlineMath math="s \mapsto H(s,t)" /> が測地線なので <InlineMath math="A = 0" /> である。</p>
                <BlockMath math="\begin{aligned} E''(0) &= \int_0^L\bigl(|V'|^2 - g(R(V,\gamma')\gamma',V)\bigr)dt \\ &= -\int_0^LK(V,\gamma')\,dt < 0 \end{aligned}" />
                <p><InlineMath math="E'(0) = 0" /> なので、小さい <InlineMath math="s \ne 0" /> で <InlineMath math="E(c_s) < E(\gamma)" /> で、Proposition 3.2-1 より <InlineMath math="L(c_s)^2 \le 2LE(c_s) < 2LE(\gamma) = L^2" /> である。<InlineMath math="c_s" /> は同じ自由ホモトピー類の、より短い閉曲線で、<InlineMath math="\gamma" /> の最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、条件の必要性を見ます。</p>

            <ContentBox type="example" title="Example 5.2-3 (条件の必要性)">
                <p>実射影平面 <InlineMath math="\mathbb{R}P^2" /> は、<InlineMath math="K = 1" />、偶数次元、コンパクトであるが、向き付け不可能で、基本群は <InlineMath math="\mathbb{Z}/2" /> である。実射影空間 <InlineMath math="\mathbb{R}P^3" /> は、<InlineMath math="K = 1" />、向き付け可能、コンパクトであるが、奇数次元で、基本群は <InlineMath math="\mathbb{Z}/2" /> である。したがって、向き付け可能性と偶数次元は、どちらも外せない。</p>
            </ContentBox>
            <p className="leading-relaxed">定理の使い方について、補足します。</p>

            <ContentBox type="remark" title="シンジの定理の系と使い方">
                <p>向き付け不可能な場合も、向き付けの2重被覆（断面曲率は同じで正）にシンジの定理を適用でき、基本群は <InlineMath math="\mathbb{Z}/2" /> になります。したがって、偶数次元のコンパクトな多様体で <InlineMath math="K > 0" /> なら、基本群は <InlineMath math="1" /> か <InlineMath math="\mathbb{Z}/2" /> のいずれかです。この定理は、たとえば、トーラス <InlineMath math="T^2" /> や <InlineMath math="S^1\times S^3" /> が、<InlineMath math="K > 0" /> の計量をもたないことを意味します（どちらも偶数次元で向き付け可能で、基本群が単位群でない）。一方、単連結な <InlineMath math="S^2\times S^2" /> が、<InlineMath math="K > 0" /> の計量をもつかどうかは、定理からは決まらず、未解決の問題（ホップ予想）として知られています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完備で <InlineMath math="\mathrm{Ric} \ge (n-1)\kappa > 0" /> ならば、直径は <InlineMath math="\pi/\sqrt\kappa" /> 以下で、コンパクトである（Theorem 5.2-1）。</li>
                    <li>このとき、基本群は有限である（Lemma 5.2-1、Corollary 5.2-1）。</li>
                    <li>偶数次元で向き付け可能な閉多様体は、<InlineMath math="K > 0" /> ならば単連結である（Theorem 5.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
