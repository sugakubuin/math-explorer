import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CohomologyComputations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまでの道具を使って、基本的な多様体のコホモロジーを計算します。結果から、球面のベクトル場に関する古典的な定理も導けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">計算の方針は、空間をよくわかる部分に分けて、次元についての帰納法を行うことです。球面では、南北の2つの開集合が可縮で、重なりは次元の低い球面に縮みます。</p>
            <p className="leading-relaxed">球面、射影空間、トーラスの順に扱います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">球面</h2>

            <ContentBox type="theorem" title="Theorem 8.4-1 (球面のコホモロジー)">
                <p><InlineMath math="n \ge 1" /> のとき、<InlineMath math="H^k(S^n)" /> は <InlineMath math="k = 0, n" /> で <InlineMath math="\mathbb{R}" />、それ以外の <InlineMath math="k" /> で <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法を使う。<InlineMath math="n = 1" /> は Proposition 8.1-1 と Example 8.3-2 である。<InlineMath math="n \ge 2" /> とし、<InlineMath math="U, V" /> を南北の極を除いた集合とする。<InlineMath math="U, V" /> は <InlineMath math="\mathbb{R}^n" /> と微分同相で、<InlineMath math="U \cap V" /> は <InlineMath math="\mathbb{R}^n \setminus \{0\}" /> と微分同相なので、Example 8.2-2 より <InlineMath math="S^{n-1}" /> と同じコホモロジーをもつ。系列の低次の部分は</p>
                <BlockMath math="\begin{aligned} 0 &\to \mathbb{R} \to \mathbb{R}^2 \to \mathbb{R} \\ &\to H^1(S^n) \to 0 \end{aligned}" />
                <p>で、<InlineMath math="\mathbb{R}^2 \to \mathbb{R}" /> は全射なので <InlineMath math="H^1(S^n) = 0" /> である。<InlineMath math="k \ge 2" /> では両側の <InlineMath math="H(U), H(V)" /> が消えて、<InlineMath math="H^k(S^n) \cong H^{k-1}(S^{n-1})" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="H^n(S^n)" /> は1次元で、Example 7.2-2 の <InlineMath math="\omega_0" /> の積分は <InlineMath math="0" /> でありません。したがって <InlineMath math="[\omega_0]" /> が基底で、<InlineMath math="n" />-形式が完全であることは積分が <InlineMath math="0" /> であることと同値です。</p>

            <ContentBox type="theorem" title="Theorem 8.4-2 (球面のベクトル場)">
                <p><InlineMath math="n" /> が偶数ならば、<InlineMath math="S^n" /> 上の滑らかなベクトル場は必ず零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点のないベクトル場があれば、長さで割って <InlineMath math="|v(x)| = 1" />、<InlineMath math="v(x) \perp x" /> とできる。</p>
                <BlockMath math="H(x,t) = (\cos\pi t)\,x + (\sin\pi t)\,v(x)" />
                <p>は <InlineMath math="S^n" /> に値をもち、恒等写像と対蹠写像 <InlineMath math="a" /> を結ぶ。Theorem 8.2-1 より <InlineMath math="a^* = \mathrm{id}" /> である。一方 Example 7.2-2 より <InlineMath math="a^*[\omega_0] = (-1)^{n+1}[\omega_0]" /> で、<InlineMath math="[\omega_0] \ne 0" /> なので <InlineMath math="n" /> は奇数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ベクトル場の定理は、位相的な情報が解析的な対象の存在を妨げることを示す例です。どこにも <InlineMath math="0" /> がない場があれば、球面の恒等写像を対蹠写像に変形できてしまいます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実射影空間</h2>
            <p className="leading-relaxed">局所微分同相 <InlineMath math="\pi : S^n \to \mathbb{R}P^n" /> を使います。</p>

            <ContentBox type="theorem" title="Theorem 8.4-3 (射影空間のコホモロジー)">
                <p><InlineMath math="n \ge 1" /> のとき、<InlineMath math="H^0(\mathbb{R}P^n) = \mathbb{R}" /> であり、<InlineMath math="0 < k < n" /> で <InlineMath math="H^k = 0" /> である。<InlineMath math="H^n" /> は、<InlineMath math="n" /> が奇数なら <InlineMath math="\mathbb{R}" />、偶数なら <InlineMath math="0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{R}P^n" /> の形式は、<InlineMath math="\pi^*" /> により <InlineMath math="a^*\eta = \eta" /> を満たす <InlineMath math="S^n" /> の形式と1対1に対応する。<InlineMath math="\pi^* : H^k(\mathbb{R}P^n) \to H^k(S^n)" /> は単射である。実際 <InlineMath math="\pi^*\omega = d\eta" /> ならば、<InlineMath math="\eta' = (\eta + a^*\eta)/2" /> は <InlineMath math="a" /> で不変で <InlineMath math="d\eta' = \pi^*\omega" /> となる。像は <InlineMath math="a^*" /> で不変な類の全体である。不変な類 <InlineMath math="[\alpha]" /> は、不変な形式 <InlineMath math="(\alpha + a^*\alpha)/2" /> で代表できるからである。<InlineMath math="0" /> 次では定数が不変で、<InlineMath math="n" /> 次では <InlineMath math="a^*[\omega_0] = (-1)^{n+1}[\omega_0]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">射影空間は球面の対蹠点を同一視したものなので、その形式は、対蹠写像で不変な球面の形式と対応します。球面の計算結果がそのまま利用できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">トーラス</h2>

            <ContentBox type="proposition" title="Proposition 8.4-1 (円周との直積)">
                <p><InlineMath math="H^*(M)" /> がすべて有限次元ならば、次が成り立つ（<InlineMath math="H^{-1} = 0" />）。</p>
                <BlockMath math="\begin{aligned} \dim H^k(M \times S^1) &= \dim H^k(M) \\ &\quad + \dim H^{k-1}(M) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^1" /> を2つの開弧で覆い、<InlineMath math="U, V" /> をそれらと <InlineMath math="M" /> の直積とする。Example 8.2-2 より <InlineMath math="H^k(U) = H^k(V) = H^k(M)" />、重なりは2つの成分をもち <InlineMath math="H^k(U \cap V) = H^k(M)^2" /> である。系列の写像は <InlineMath math="\beta_k(a,b) = (b-a, b-a)" /> で、核と余核はともに <InlineMath math="H^k(M)" /> と同型である。完全性より</p>
                <BlockMath math="\begin{aligned} 0 \to \mathrm{Coker}\,\beta_{k-1} &\to H^k(M \times S^1) \\ &\to \mathrm{Ker}\,\beta_k \to 0 \end{aligned}" />
                <p>が完全なので、次元の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">トーラスは円周の直積なので、円周の情報を順に掛け合わせることで計算できます。次元は二項係数になり、各次数の基底は角の形式のウェッジ積で与えられます。具体的な基底を書き下せる点も、この例の利点です。</p>

            <p className="leading-relaxed">この漸化式を、トーラスに適用します。</p>

            <ContentBox type="example" title="Example 8.4-1 (トーラス)">
                <p><InlineMath math="T^n = T^{n-1} \times S^1" /> に帰納的に使うと、二項係数の漸化式と同じになり</p>
                <BlockMath math="\dim H^k(T^n) = \binom{n}{k}" />
                <p>である。<InlineMath math="T^2" /> では次元が <InlineMath math="1, 2, 1" /> で、2つの角の形式 <InlineMath math="d\theta_1" />、<InlineMath math="d\theta_2" /> が <InlineMath math="H^1" /> の基底になる。</p>
            </ContentBox>
            <p className="leading-relaxed">次元の交代和 <InlineMath math="\displaystyle \sum(-1)^k\dim H^k(M)" /> を<b>オイラー標数</b>といいます。球面 <InlineMath math="S^2" /> では <InlineMath math="2" />、トーラス <InlineMath math="T^2" /> では <InlineMath math="0" /> です。</p>

            <ContentBox type="remark" title="毛玉の定理の一般化">
                <p>偶数次元の球面のオイラー標数は <InlineMath math="2" /> で <InlineMath math="0" /> ではありません。コンパクトな多様体上のベクトル場の零点の指数の和は、オイラー標数に等しいことが知られています（ポアンカレ＝ホップの定理）。この一般化は微分トポロジーで扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">これらの計算から、球面、射影空間、トーラスが互いに微分同相でないことが、次元を比べるだけでわかる場合があります。次節では、位相的な見方との関係を述べます。</p>

            <ContentBox type="note" title="§8.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="S^n" /> のコホモロジーは <InlineMath math="0" /> 次と <InlineMath math="n" /> 次だけが <InlineMath math="1" /> 次元である（Theorem 8.4-1）。</li>
                    <li>偶数次元の球面には、零点のないベクトル場がない（Theorem 8.4-2）。</li>
                    <li><InlineMath math="\mathbb{R}P^n" /> の <InlineMath math="H^n" /> は向き付け可能性を反映する（Theorem 8.4-3）。</li>
                    <li><InlineMath math="T^n" /> の <InlineMath math="H^k" /> の次元は二項係数である（Example 8.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
